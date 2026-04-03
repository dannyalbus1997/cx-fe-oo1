"use client";

import { useState, useCallback, useMemo, useRef } from "react";
import {
  getInitialPaymentTypesData,
  PAYMENT_TYPE_TO_API_KEY,
  type FeeField,
  type PaymentTypeData,
} from "./account-fees.data";
import toast from "react-hot-toast";
import { PAGINATION } from "@shared/utils";
import { useSearchParams } from "next/navigation";
import { useMutationApi } from "@root/utils/hooks/use-mutation-api";
import { useCreateAccountFeeRecommendationMutation, useGetAccountFeeRecommendationsQuery, useDeleteAccountFeeRecommendationMutation } from "@root/services/app/home/home-api";

const getFeeValue = (fees: FeeField[], name: string): number => {
  return fees.find((fee) => fee.name === name)?.value ?? 0;
};

const transformToApiPayload = (
  paymentTypesData: Record<string, PaymentTypeData>,
  companyId: string | null,
  enabledPaymentTypes: Record<string, boolean>
) => {
  if (!companyId) {
    throw new Error("Company ID is required");
  }

  const firstEnabledPaymentType =
    Object.keys(enabledPaymentTypes).find((key) => enabledPaymentTypes[key]) || "SWIFT";

  const mainPaymentTypeData = paymentTypesData[firstEnabledPaymentType];
  if (!mainPaymentTypeData) {
    throw new Error(`Payment type "${firstEnabledPaymentType}" not found`);
  }

  const monthlyFeeValue = getFeeValue(mainPaymentTypeData.otherFees, "monthlyFee");
  const integrationFeeValue = getFeeValue(mainPaymentTypeData.otherFees, "integrationFee");
  const minimumBalanceLimit = getFeeValue(mainPaymentTypeData.otherFees, "minimumBalanceLimit");
  const minimumBalanceFeePerDay = getFeeValue(
    mainPaymentTypeData.otherFees,
    "minimumBalanceFeePerDay"
  );

  const customFeeTypes: Record<
    string,
    {
      isEnabled: boolean;
      incoming: {
        baseFee: number;
        percentage: number;
        minFee: number;
        maxFee: number;
      };
      outgoing: {
        baseFee: number;
        percentage: number;
        minFee: number;
        maxFee: number;
      };
    }
  > = {};

  Object.entries(paymentTypesData).forEach(([paymentType, data]) => {
    const isEnabled = enabledPaymentTypes[paymentType];

    if (!isEnabled) {
      return;
    }

    const apiKey = PAYMENT_TYPE_TO_API_KEY[paymentType];
    if (!apiKey) {
      throw new Error(`API key not found for payment type "${paymentType}"`);
    }

    const incomingBaseFee = getFeeValue(data.incomingFees, "baseFee");
    const incomingPercentage = getFeeValue(data.incomingFees, "percentageFee");
    const incomingMinFee = getFeeValue(data.incomingFees, "minimumFee");
    const incomingMaxFee = getFeeValue(data.incomingFees, "maximumFee");

    const outgoingBaseFee = getFeeValue(data.outgoingFees, "baseFee");
    const outgoingPercentage = getFeeValue(data.outgoingFees, "percentageFee");
    const outgoingMinFee = getFeeValue(data.outgoingFees, "minimumFee");
    const outgoingMaxFee = getFeeValue(data.outgoingFees, "maximumFee");

    customFeeTypes[apiKey] = {
      isEnabled: true,
      incoming: {
        baseFee: incomingBaseFee,
        percentage: incomingPercentage,
        minFee: incomingMinFee,
        maxFee: incomingMaxFee,
      },
      outgoing: {
        baseFee: outgoingBaseFee,
        percentage: outgoingPercentage,
        minFee: outgoingMinFee,
        maxFee: outgoingMaxFee,
      },
    };

    if (paymentType === "SWIFT") {
      const fxExchangeData = data.exchangeFees || [];
      const fxBaseFee = getFeeValue(fxExchangeData, "fxExchange");

      customFeeTypes.FX_EXCHANGE = {
        isEnabled: fxBaseFee > 0,
        incoming: {
          baseFee: 0,
          percentage: 0,
          minFee: 0,
          maxFee: 0,
        },
        outgoing: {
          baseFee: fxBaseFee,
          percentage: 0,
          minFee: fxBaseFee,
          maxFee: fxBaseFee,
        },
      };
    }
  });

  if (Object.keys(customFeeTypes).length === 0) {
    throw new Error("At least one payment type must be enabled");
  }

  const integrationFeePlanItems =
    integrationFeeValue > 0
      ? [
          {
            feeAmount: integrationFeeValue,
            currencyCode: "GBP",
            serviceProviderId: "",
          },
        ]
      : [];

  const payload = {
    companyId,
    monthlyFee: {
      monthlyFee: monthlyFeeValue,
      monthlyFeeEnabled: monthlyFeeValue > 0,
    },
    customFeeTypes,
    integrationFee: {
      feePlanItems: integrationFeePlanItems,
    },
    balance: {
      minimumBalanceLimit,
      maximumBalanceLimit: 100000,
      applyMinimumBalanceLimit: minimumBalanceLimit > 0,
      minimumBalanceFeePerDay,
    },
  };

  return payload;
};

export const useAccountFees = () => {
  const searchParams = useSearchParams();
  const companyId = searchParams.get("clientId");

  const [activeTab, setActiveTab] = useState(0);
  const initialData = getInitialPaymentTypesData();

  const [commonOtherFees, setCommonOtherFees] = useState<FeeField[]>(
    initialData.SWIFT.otherFees
  );
  const [commonExchangeFees, setCommonExchangeFees] = useState<FeeField[]>(
    initialData.SWIFT.exchangeFees
  );

  const [paymentTypesData, setPaymentTypesData] = useState<Record<string, PaymentTypeData>>(() => {
    const data = getInitialPaymentTypesData();
    const sharedOtherFees = initialData.SWIFT.otherFees;
    const sharedExchangeFees = initialData.SWIFT.exchangeFees;
    Object.keys(data).forEach((key) => {
      data[key].otherFees = sharedOtherFees;
      data[key].exchangeFees = sharedExchangeFees;
    });
    return data;
  });
  const [enabledPaymentTypes, setEnabledPaymentTypes] = useState<Record<string, boolean>>({});
  const [offerLetterToDelete, setOfferLetterToDelete] = useState<string | null>(null);
  const [viewOfferLetterId, setViewOfferLetterId] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    limit: PAGINATION.PAGE_LIMIT,
    offset: PAGINATION.CURRENT_PAGE,
  });

  const queryParams: Record<string, number | string | undefined> = {
    companyId: companyId || undefined,
    limit: pagination.limit,
    offset: pagination.offset,
  };

  const { data: accountFeeRecommendationsResponse, refetch: refetchAccountFeeRecommendations, isFetching: isFetchingAccountFeeRecommendations } = useGetAccountFeeRecommendationsQuery(queryParams, {
    skip: !companyId,
  });

  const accountFeeRecommendations = accountFeeRecommendationsResponse?.data?.records;
  const offerLetterMeta = accountFeeRecommendationsResponse?.data?.meta;
  const offerLetterTotalPages = offerLetterMeta?.pages ?? 0;
  const offerLetterCurrentPage = offerLetterMeta?.page ?? 1;

  const [deleteAccountFeeRecommendation, { isLoading: isDeleting }] = useDeleteAccountFeeRecommendationMutation();

  const resetEnabledCallbacks = useRef<Record<string, () => void>>({});

  const createMutationProps = useMemo(
    () => ({
      apiQuery: useCreateAccountFeeRecommendationMutation,
    }),
    []
  );

  const { handleQuery, isLoading: isCreating } = useMutationApi(createMutationProps);

  const handleFeeChange = useCallback(
    (paymentType: string, section: string, fieldName: string, value: number | undefined) => {
      const updateFees = (fees: FeeField[]) =>
        fees.map((fee) => (fee.name === fieldName ? { ...fee, value } : fee));

      if (section === "Other Fees and Limits") {
        const updatedOtherFees = updateFees(commonOtherFees);
        setCommonOtherFees(updatedOtherFees);

        setPaymentTypesData((prev) => {
          const updated: Record<string, PaymentTypeData> = {};
          Object.keys(prev).forEach((key) => {
            updated[key] = {
              ...prev[key],
              otherFees: updatedOtherFees,
            };
          });
          return updated;
        });
      } else if (section === "Exchange Fees") {
        const updatedExchangeFees = updateFees(commonExchangeFees);
        setCommonExchangeFees(updatedExchangeFees);

        setPaymentTypesData((prev) => {
          const updated: Record<string, PaymentTypeData> = {};
          Object.keys(prev).forEach((key) => {
            updated[key] = {
              ...prev[key],
              exchangeFees: updatedExchangeFees,
            };
          });
          return updated;
        });
      } else {
        setPaymentTypesData((prev) => {
          const currentData = prev[paymentType];
          let updatedData = { ...currentData };

          switch (section) {
            case "Incoming Fees":
              updatedData = { ...updatedData, incomingFees: updateFees(currentData.incomingFees) };
              break;
            case "Outgoing Funds":
              updatedData = { ...updatedData, outgoingFees: updateFees(currentData.outgoingFees) };
              break;
          }

          return {
            ...prev,
            [paymentType]: updatedData,
          };
        });
      }
    },
    [commonOtherFees, commonExchangeFees]
  );

  const handleCreateOfferLetter = useCallback(
    async () => {
      try {
        const payload = transformToApiPayload(paymentTypesData, companyId, enabledPaymentTypes);
        await handleQuery(payload);

        toast.success("Letter created successfully");
        setPagination({ limit: PAGINATION.PAGE_LIMIT, offset: PAGINATION.CURRENT_PAGE });
        await refetchAccountFeeRecommendations();

        const resetData = getInitialPaymentTypesData();
        const sharedOtherFees = resetData.SWIFT.otherFees;
        const sharedExchangeFees = resetData.SWIFT.exchangeFees;

        setCommonOtherFees(sharedOtherFees);
        setCommonExchangeFees(sharedExchangeFees);

        const resetPaymentTypesData: Record<string, PaymentTypeData> = {};
        Object.keys(resetData).forEach((key) => {
          resetPaymentTypesData[key] = {
            ...resetData[key],
            otherFees: sharedOtherFees,
            exchangeFees: sharedExchangeFees,
          };
        });
        setPaymentTypesData(resetPaymentTypesData);

        Object.values(resetEnabledCallbacks.current).forEach((resetCallback) => {
          if (resetCallback) {
            resetCallback();
          }
        });
        setEnabledPaymentTypes({});
      } catch (error: any) {
        toast.error(error?.message || "Failed to create letter");
      }
    },
    [paymentTypesData, companyId, enabledPaymentTypes, handleQuery, refetchAccountFeeRecommendations]
  );

  const handleEnabledChange = useCallback((paymentType: string, enabled: boolean) => {
    setEnabledPaymentTypes((prev) => ({
      ...prev,
      [paymentType]: enabled,
    }));
  }, []);

  const registerResetEnabledCallback = useCallback((paymentType: string, callback: () => void) => {
    resetEnabledCallbacks.current[paymentType] = callback;
  }, []);

  const handleViewOfferLetter = useCallback((id: string) => {
    setViewOfferLetterId(id);
  }, []);

  const handleCloseAgreementModal = useCallback(() => {
    setViewOfferLetterId(null);
  }, []);

  const handleEditOfferLetter = useCallback((id: string) => {
    setViewOfferLetterId(id);
  }, []);

  const handleDeleteOfferLetter = useCallback((id: string) => {
    setOfferLetterToDelete(id);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!offerLetterToDelete) return;

    try {
      await deleteAccountFeeRecommendation(offerLetterToDelete).unwrap();
      toast.success("Offer letter deleted successfully");
      setOfferLetterToDelete(null);
      setPagination({ limit: PAGINATION.PAGE_LIMIT, offset: PAGINATION.CURRENT_PAGE });
      await refetchAccountFeeRecommendations();
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message || "Failed to delete offer letter");
    }
  }, [offerLetterToDelete, deleteAccountFeeRecommendation, refetchAccountFeeRecommendations]);

  const handleCloseDeleteModal = useCallback(() => {
    setOfferLetterToDelete(null);
  }, []);

  return {
    activeTab,
    setActiveTab,
    handleFeeChange,
    paymentTypesData,
    enabledPaymentTypes,
    handleEnabledChange,
    handleEditOfferLetter,
    handleViewOfferLetter,
    handleDeleteOfferLetter,
    handleCreateOfferLetter,
    accountFeeRecommendations,
    offerLetterTotalPages,
    offerLetterCurrentPage,
    isFetchingAccountFeeRecommendations,
    offerLetterPaginationLimit: pagination.limit,
    setOfferLetterPagination: setPagination,
    registerResetEnabledCallback,
    isCreatingOfferLetter: isCreating,
    offerLetterToDelete,
    handleConfirmDelete,
    handleCloseDeleteModal,
    isDeletingOfferLetter: isDeleting,
    viewOfferLetterId,
    handleCloseAgreementModal,
    companyId,
  };
};

