import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

import {
  useGetCheckListQuery,
  useGetCompanyByIdQuery,
  useUpdateApplicantStatusMutation,
} from "@root/services/app/accounts-api/accounts-api";

interface UseChecklistOptions {
  initialShowDetail?: boolean;
  onDetailViewChange?: (isDetailView: boolean) => void;
}

export const useChecklist = ({
  initialShowDetail = false,
  onDetailViewChange,
}: UseChecklistOptions = {}) => {
  const searchParams = useSearchParams();
  const clientId = searchParams.get("clientId");

  const {
    data: companyDetails,
    refetch: refetchCompanyDetails,
  } = useGetCompanyByIdQuery(clientId as string, {
    skip: !clientId,
  });

  const userChecklistData = companyDetails?.data?.checklistData?.checklist;

  const { data: checklistData } = useGetCheckListQuery(
    {},
    {
      skip: !!userChecklistData && userChecklistData.length > 0,
    }
  );

  const [updateApplicantStatus, { isLoading: isSaving }] =
    useUpdateApplicantStatusMutation();

  const [showDetail, setShowDetail] = useState(initialShowDetail);

  useEffect(() => {
    onDetailViewChange?.(showDetail);
  }, [showDetail, onDetailViewChange]);

  useEffect(() => {
    setShowDetail(initialShowDetail);
  }, [initialShowDetail]);

  const checklistItems = useMemo(() => {
    if (userChecklistData && userChecklistData.length > 0) {
      return userChecklistData;
    }
    return checklistData?.data || [];
  }, [userChecklistData, checklistData]);

  const [checkedItems, setCheckedItems] = useState<boolean[]>(() => {
    if (checklistItems && checklistItems.length > 0) {
      return checklistItems.map((item: any) => item?.checked === true);
    }
    return [];
  });

  const [comment, setComment] = useState<string>(() => {
    return companyDetails?.data?.checklistData?.comment || "";
  });

  useEffect(() => {
    if (checklistItems && checklistItems.length > 0) {
      const initialCheckedItems = checklistItems.map(
        (item: any) => item?.checked === true
      );
      setCheckedItems(initialCheckedItems);
    }

    if (companyDetails?.data?.checklistData?.comment !== undefined) {
      setComment(companyDetails?.data?.checklistData?.comment || "");
    }
  }, [companyDetails, checklistItems]);

  const handleCheckboxChange = (index: number) => {
    setCheckedItems((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setShowDetail(true);
    onDetailViewChange?.(true);
  };

  const handleBack = () => {
    setShowDetail(false);
    onDetailViewChange?.(false);
  };

  const handleSave = async () => {
    if (!clientId) {
      toast.error("Client ID is missing");
      return;
    }

    if (!checklistItems || checklistItems.length === 0) {
      toast.error("No checklist items found");
      return;
    }

    try {
      const checklistPayload = checklistItems.map((item: any, index: number) => ({
        title: item?.title || item.title,
        checked: checkedItems[index] ?? false,
      }));

      await updateApplicantStatus({
        companyId: clientId,
        checklist: checklistPayload,
        checklistComment: comment || "",
      }).unwrap();

      toast.success("Checklist updated successfully");
      refetchCompanyDetails();
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ??
        error?.message ??
        "Failed to update checklist";
      toast.error(errorMessage);
    }
  };

  const hasChanges = useMemo(() => {
    const initialComment = companyDetails?.data?.checklistData?.comment || "";
    if (comment !== initialComment) return true;

    if (!checklistItems?.length || checkedItems.length !== checklistItems.length) return false;

    return checklistItems.some(
      (item: any, i: number) => (item?.checked === true) !== checkedItems[i]
    );
  }, [comment, checkedItems, checklistItems, companyDetails]);

  return {
    showDetail,
    checklistItems,
    checkedItems,
    comment,
    isSaving,
    hasChanges,
    setComment,
    handleCheckboxChange,
    handleButtonClick,
    handleBack,
    handleSave,
  };
};
