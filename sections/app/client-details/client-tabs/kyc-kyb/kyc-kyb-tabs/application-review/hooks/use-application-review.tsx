"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSearchParams } from "next/navigation";
import type {
  ChangeStatusFormData,
  AssignToFormData,
  UpdateComplianceStatusFormData,
  ChangeTypeFormData,
} from "../data/application-review.data";
import {
  changeStatusValidationSchema,
  assignToValidationSchema,
  updateComplianceStatusValidationSchema,
  changeTypeValidationSchema,
  updateSumsubStatusValidationSchema,
  REJECTION_REASON_DEFAULT,
  validateRejectionReasons,
} from "../data/application-review.data";
import {
  useGetCompanyByIdQuery,
  usePostApprovedSumsubStatusMutation,
  usePostRejectedSumsubStatusMutation,
  usePostReverificationRequiredSumsubStatusMutation,
  usePostRestartVerificationMutation,
  useUpdateApplicantStatusMutation,
  useLazyDownloadCompanyOnboardingDataQuery,
} from "@root/services/app/accounts-api/accounts-api";
import { useLazyGetApplicantDataQuery } from "@root/services/sumsub-api/sumsub-api";
import { downloadFile } from "@root/utils/helper/download-file";
import { EXPORT_FILE_TYPE, EXPORT_TYPE } from "@root/utils/constants/file";
import toast from "react-hot-toast";

export type ModalType =
  | "changeStatus"
  | "assignTo"
  | "updateComplianceStatus"
  | "changeType"
  | "updateSumsubStatus"
  | null;

const getApiErrorMessage = (error: any, fallback: string) =>
  error?.data?.message ??
  error?.message ??
  error?.data?.errors?.[0] ??
  error?.errors?.[0] ??
  fallback;

export const useApplicationReview = () => {
  const searchParams = useSearchParams();
  const clientId = searchParams.get("clientId");
  const [updateApplicantStatus, updateApplicantStatusState] =
    useUpdateApplicantStatusMutation();

  const {
    data: companyDetails,
    isLoading: isCompanyDetailsLoading,
    isFetching: isCompanyDetailsFetching,
  } = useGetCompanyByIdQuery(clientId as string);

  const applicantId = companyDetails?.data?.primaryUser?.sumsubApplicantId;

  const [
    getSumsubData,
    {
      data: sumsubData,
      isLoading: isGetSumsubDataInitialLoading,
      isFetching: isGetSumsubDataFetching,
    },
  ] = useLazyGetApplicantDataQuery();

  const isGetSumsubDataLoading =
    isGetSumsubDataInitialLoading || isGetSumsubDataFetching;

  const [sumsubRunKey, setSumsubRunKey] = useState(0);

  const [postApprovedSumsubStatus, approvedSumsubState] =
    usePostApprovedSumsubStatusMutation();
  const [postRejectedSumsubStatus, rejectedSumsubState] =
    usePostRejectedSumsubStatusMutation();
  const [postReverificationRequiredSumsubStatus, reverificationSumsubState] =
    usePostReverificationRequiredSumsubStatusMutation();
  const [postRestartVerification, restartVerificationState] =
    usePostRestartVerificationMutation();

  const isUpdateSumsubStatusLoading =
    approvedSumsubState.isLoading ||
    rejectedSumsubState.isLoading ||
    reverificationSumsubState.isLoading ||
    restartVerificationState.isLoading;

  const [downloadCompanyOnboardingData] =
    useLazyDownloadCompanyOnboardingDataQuery();

  const [modalType, setModalType] = useState<ModalType>(null);
  const [threeDotsAnchorEl, setThreeDotsAnchorEl] =
    useState<null | HTMLElement>(null);
  const [isVerificationHistoryModalOpen, setIsVerificationHistoryModalOpen] =
    useState(false);

  // Form methods for change status modal
  const changeStatusMethods = useForm<ChangeStatusFormData>({
    defaultValues: {
      status: null,
      reasonForUpdate: "",
    },
    resolver: yupResolver<ChangeStatusFormData>(changeStatusValidationSchema),
  });

  // Form methods for assign to modal
  const assignToMethods = useForm<AssignToFormData>({
    defaultValues: {
      assignTo: null,
      reasonForChange: "",
    },
    resolver: yupResolver<AssignToFormData>(assignToValidationSchema),
  });

  // Form methods for update compliance status modal
  const updateComplianceStatusMethods = useForm<UpdateComplianceStatusFormData>(
    {
      defaultValues: {
        status: null,
        reasonForChange: "",
      },
      resolver: yupResolver<UpdateComplianceStatusFormData>(
        updateComplianceStatusValidationSchema,
      ),
    },
  );

  // Form methods for change type modal
  const changeTypeMethods = useForm<ChangeTypeFormData>({
    defaultValues: {
      status: null,
      reasonForUpdate: "",
    },
    resolver: yupResolver<ChangeTypeFormData>(changeTypeValidationSchema),
  });

  const updateSumsubStatusMethods = useForm<any>({
    defaultValues: {
      status: null,
      action: "",
      reasonForChange: "",
      reason: REJECTION_REASON_DEFAULT,
    },
    resolver: yupResolver<any>(updateSumsubStatusValidationSchema),
  });

  const {
    handleSubmit: handleChangeStatusSubmit,
    reset: resetChangeStatusForm,
  } = changeStatusMethods;

  const { handleSubmit: handleAssignToSubmit, reset: resetAssignToForm } =
    assignToMethods;

  const {
    handleSubmit: handleUpdateComplianceStatusSubmit,
    reset: resetUpdateComplianceStatusForm,
  } = updateComplianceStatusMethods;

  const { handleSubmit: handleChangeTypeSubmit, reset: resetChangeTypeForm } =
    changeTypeMethods;

  const {
    handleSubmit: handleUpdateSumsubStatusSubmit,
    reset: resetUpdateSumsubStatusForm,
  } = updateSumsubStatusMethods;

  const handleDownload = async (format: "pdf" | "excel" | "csv") => {
    if (!clientId) {
      toast.error("Company ID is missing");
      return;
    }

    try {
      const blob = await downloadCompanyOnboardingData({
        companyId: clientId,
        format: format,
      }).unwrap();

      const fileExtension =
        format === "excel" ? "xlsx" : format === "csv" ? "csv" : "pdf";
      const fileName = `company-onboarding-data-${new Date().getTime()}.${fileExtension}`;
      const mimeType =
        format === "excel"
          ? EXPORT_FILE_TYPE[EXPORT_TYPE.XLS]
          : format === "csv"
            ? EXPORT_FILE_TYPE[EXPORT_TYPE.CSV]
            : EXPORT_FILE_TYPE[EXPORT_TYPE.PDF];

      downloadFile(blob, fileName, mimeType);
      toast.success("File downloaded successfully");
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ?? error?.message ?? "Failed to download file";
      toast.error(errorMessage);
    }
  };

  const handleGetSumsubData = async () => {
    // if (!applicantId) return;
    try {
      await getSumsubData(applicantId.toString()).unwrap();
      setSumsubRunKey((prev) => prev + 1);
      toast.success("Sumsub Data Fetched Successfully");
    } catch (error: any) {
      const msg = getApiErrorMessage(error, "Failed to fetch Sumsub Data");
      toast.error(msg);
    }
  };

  const handleEdit = (field: string) => {
    if (field === "Application Status") {
      setModalType("changeStatus");
    } else if (field === "Compliance Person") {
      setModalType("assignTo");
    } else if (
      field === "Compliance Status" ||
      field === "Stage 1" ||
      field === "Service Providers"
    ) {
      setModalType("updateComplianceStatus");
    } else if (field === "Application Type") {
      setModalType("changeType");
    } else if (field === "Sumsub Status") {
      setModalType("updateSumsubStatus");
    }
  };

  const handleThreeDots = (event: React.MouseEvent<HTMLElement>) => {
    setThreeDotsAnchorEl(event.currentTarget);
  };

  const handleCloseThreeDotsMenu = () => {
    setThreeDotsAnchorEl(null);
  };

  const handleChangeStatusFromMenu = () => {
    handleCloseThreeDotsMenu();
    setModalType("changeStatus");
  };

  const handleVerificationHistory = () => {
    handleCloseThreeDotsMenu();
    setIsVerificationHistoryModalOpen(true);
  };

  const handleCloseVerificationHistoryModal = () => {
    setIsVerificationHistoryModalOpen(false);
  };

  const handleCloseModal = () => {
    if (modalType === "changeStatus") {
      resetChangeStatusForm();
    } else if (modalType === "assignTo") {
      resetAssignToForm();
    } else if (modalType === "updateComplianceStatus") {
      resetUpdateComplianceStatusForm();
    } else if (modalType === "changeType") {
      resetChangeTypeForm();
    } else if (modalType === "updateSumsubStatus") {
      resetUpdateSumsubStatusForm();
    }
    setModalType(null);
  };

  const onSubmitChangeStatus = (data: ChangeStatusFormData) => {
    // Payload required by PATCH /dashboard/update-applicant-status
    const payload = {
      companyId: clientId,
      status: data?.status?._id,
      companyStatusReason: data?.reasonForUpdate,
    };

    updateApplicantStatus(payload)
      .unwrap()
      .then(() => {
        toast.success("Status updated successfully");
        handleCloseModal();
      })
      .catch((error: any) => {
        toast.error(getApiErrorMessage(error, "Failed to update status"));
      });
  };

  const onSubmitAssignTo = (data: AssignToFormData) => {
    const payload = {
      companyId: clientId,
      compliancePersonId: data?.assignTo?._id,
      complianceStatusReason: data?.reasonForChange,
    };

    updateApplicantStatus(payload)
      .unwrap()
      .then(() => {
        toast.success("Compliance person assigned successfully");
        handleCloseModal();
      })
      .catch((error: any) => {
        toast.error(
          getApiErrorMessage(error, "Failed to assign compliance person"),
        );
      });
  };

  const onSubmitUpdateComplianceStatus = (
    data: UpdateComplianceStatusFormData,
  ) => {
    const payload = {
      companyId: clientId,
      complianceStatus: data?.status?.label,
      complianceStatusReason: data?.reasonForChange,
    };

    updateApplicantStatus(payload)
      .unwrap()
      .then(() => {
        toast.success("Compliance status updated successfully");
        handleCloseModal();
      })
      .catch((error: any) => {
        toast.error(
          getApiErrorMessage(error, "Failed to update compliance status"),
        );
      });
  };

  const onSubmitChangeType = () => {
    // TODO: Add API call here to update the application type
    toast.success("Application type updated successfully");
    handleCloseModal();
  };

  const onSubmitUpdateSumsubStatus = (data: any) => {
    if (data?.status?.label === "Approved") {
      const payload = {
        userId: companyDetails?.data?.primaryUser?.id,
        note: data?.reasonForChange,
      };

      postApprovedSumsubStatus(payload)
        .unwrap()
        .then(() => {
          toast.success("Sumsub status approved successfully");
          handleCloseModal();
        })
        .catch((error: any) => {
          toast.error(
            getApiErrorMessage(error, "Failed to approve Sumsub status"),
          );
        });
    } else if (data?.status?.label === "Rejected") {
      if (!validateRejectionReasons(data?.reason)) {
        toast.error("Please select at least one rejection reason");
        return;
      }
      const payload = {
        userId: companyDetails?.data?.primaryUser?.id,
        reason: data?.reason ?? REJECTION_REASON_DEFAULT,
      };

      postRejectedSumsubStatus(payload)
        .unwrap()
        .then(() => {
          toast.success("Sumsub status rejected successfully");
          handleCloseModal();
        })
        .catch((error: any) => {
          toast.error(
            getApiErrorMessage(error, "Failed to reject Sumsub status"),
          );
        });
    } else if (data?.status?.label === "Re-verification Required") {
      const userId = companyDetails?.data?.primaryUser?.id;

      // Check which action was selected
      if (data?.action === "1") {
        const payload = {
          userId: userId,
          note: data?.reasonForChange,
        };
        // Reinitiate Verification Process - call restart verification API
        postRestartVerification(payload)
          .unwrap()
          .then(() => {
            toast.success("Verification restarted successfully");
            handleCloseModal();
          })
          .catch((error: any) => {
            toast.error(
              getApiErrorMessage(error, "Failed to restart verification"),
            );
          });
      } else if (data?.action === "2") {
        // Provide Documents - call document requested API
        const payload = {
          userId: userId,
          note: data?.reasonForChange,
        };

        postReverificationRequiredSumsubStatus(payload)
          .unwrap()
          .then(() => {
            toast.success("Re-verification requested successfully");
            handleCloseModal();
          })
          .catch((error: any) => {
            toast.error(
              getApiErrorMessage(error, "Failed to request re-verification"),
            );
          });
      }
    }
  };

  // Get current modal config based on modalType
  const getModalConfig = () => {
    switch (modalType) {
      case "changeStatus":
        return {
          title: "Change Status",
          methods: changeStatusMethods,
          handleSubmit: handleChangeStatusSubmit,
          onSubmit: onSubmitChangeStatus as (data: any) => void,
        };
      case "assignTo":
        return {
          title: "Assign To",
          methods: assignToMethods,
          handleSubmit: handleAssignToSubmit,
          onSubmit: onSubmitAssignTo as (data: any) => void,
        };
      case "updateComplianceStatus":
        return {
          title: "Update Compliance Status",
          methods: updateComplianceStatusMethods,
          handleSubmit: handleUpdateComplianceStatusSubmit,
          onSubmit: onSubmitUpdateComplianceStatus as (data: any) => void,
        };
      case "changeType":
        return {
          title: "Change Type",
          methods: changeTypeMethods,
          handleSubmit: handleChangeTypeSubmit,
          onSubmit: onSubmitChangeType as (data: any) => void,
        };
      case "updateSumsubStatus":
        return {
          title: "Update Sumsub Status",
          methods: updateSumsubStatusMethods,
          handleSubmit: handleUpdateSumsubStatusSubmit,
          onSubmit: onSubmitUpdateSumsubStatus as (data: any) => void,
        };
      default:
        return null;
    }
  };

  const isModalSubmitLoading =
    modalType === "updateSumsubStatus"
      ? isUpdateSumsubStatusLoading
      : updateApplicantStatusState.isLoading;

  return {
    clientId,
    companyDetails,
    isCompanyDetailsLoading,
    isCompanyDetailsFetching,
    isUpdateApplicantStatusLoading: updateApplicantStatusState.isLoading,
    isModalSubmitLoading,
    modalType,
    isModalOpen: modalType !== null,
    modalConfig: getModalConfig(),
    threeDotsAnchorEl,
    isThreeDotsMenuOpen: Boolean(threeDotsAnchorEl),
    isVerificationHistoryModalOpen,
    handleDownload,
    handleGetSumsubData,
    isGetSumsubDataLoading,
    handleEdit,
    handleThreeDots,
    handleCloseThreeDotsMenu,
    handleChangeStatusFromMenu,
    handleVerificationHistory,
    handleCloseModal,
    handleCloseVerificationHistoryModal,
    sumsubData,
    sumsubRunKey,
  };
};
