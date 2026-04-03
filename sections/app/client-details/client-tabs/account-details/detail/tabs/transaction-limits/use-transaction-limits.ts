"use client";

import {
  useCreateOrUpdateAccTransactionLimitsMutation,
  useGetAccTransactionLimitsQuery,
} from "@root/services/app/openpayd/openpayd-api";
import { errorSnackbar, successSnackbar } from "@root/utils";
import { useEffect, useRef } from "react";

export interface UseTransactionLimitsParams {
  accountId?: string;
  dailyLimits: boolean;
  monthlyLimits: boolean;
  yearlyLimits: boolean;
  minimumBalanceLimit: boolean;
  dailyOutgoingLimit: string;
  monthlyOutgoingLimit: string;
  yearlyOutgoingLimit: string;
  minBalanceLimit: string;
  minBalanceFeePerDay: string;
  handleDailyLimitsChange: (checked: boolean) => void;
  handleMonthlyLimitsChange: (checked: boolean) => void;
  handleYearlyLimitsChange: (checked: boolean) => void;
  handleMinimumBalanceLimitChange: (checked: boolean) => void;
  handleDailyOutgoingLimitChange: (value: string | number) => void;
  handleMonthlyOutgoingLimitChange: (value: string | number) => void;
  handleYearlyOutgoingLimitChange: (value: string | number) => void;
  handleMinBalanceLimitChange: (value: string | number) => void;
  handleMinBalanceFeePerDayChange: (value: string | number) => void;
}

function parseLimitValue(value: string | number): number {
  const num = parseFloat(
    String(value)
      .replace(/^EUR\s*/i, "")
      .trim(),
  );
  return Number.isFinite(num) ? num : 0;
}

function getEffectiveFromTodayUtcMidnight(): string {
  const now = new Date();
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(now.getUTCDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}T00:00:00Z`;
}

export function useTransactionLimits(params: UseTransactionLimitsParams) {
  const {
    accountId,
    dailyLimits,
    monthlyLimits,
    yearlyLimits,
    minimumBalanceLimit,
    dailyOutgoingLimit,
    monthlyOutgoingLimit,
    yearlyOutgoingLimit,
    minBalanceLimit,
    minBalanceFeePerDay,
    handleDailyLimitsChange,
    handleMonthlyLimitsChange,
    handleYearlyLimitsChange,
    handleMinimumBalanceLimitChange,
    handleDailyOutgoingLimitChange,
    handleMonthlyOutgoingLimitChange,
    handleYearlyOutgoingLimitChange,
    handleMinBalanceLimitChange,
    handleMinBalanceFeePerDayChange,
  } = params;

  const [createOrUpdateLimits, { isLoading: isLimitsSubmitting }] =
    useCreateOrUpdateAccTransactionLimitsMutation();

  const { data: limitsResponse } = useGetAccTransactionLimitsQuery(
    { accountId: accountId! },
    { skip: !accountId },
  );

  const syncedRef = useRef<string | null>(null);

  useEffect(() => {
    const data = limitsResponse?.data;
    if (!accountId || !data) return;
    const { limits = [], minimumBalanceLimit: minBal } = data;
    const syncKey = `${accountId}-${limits.length}-${minBal?.applyMinimumBalanceLimit}-${minBal?.minimumBalanceLimit}-${minBal?.minimumBalanceFeePerDay}`;
    if (syncedRef.current === syncKey) return;
    syncedRef.current = syncKey;

    limits.forEach((record: any) => {
      switch (record.limitType) {
        case "DAILY":
          handleDailyLimitsChange(record.status);
          handleDailyOutgoingLimitChange(record.value);
          break;
        case "MONTHLY":
          handleMonthlyLimitsChange(record.status);
          handleMonthlyOutgoingLimitChange(record.value);
          break;
        case "YEARLY":
          handleYearlyLimitsChange(record.status);
          handleYearlyOutgoingLimitChange(record.value);
          break;
        default:
          break;
      }
    });

    if (minBal) {
      handleMinimumBalanceLimitChange(minBal.applyMinimumBalanceLimit);
      handleMinBalanceLimitChange(minBal.minimumBalanceLimit);
      handleMinBalanceFeePerDayChange(minBal.minimumBalanceFeePerDay);
    }
  }, [
    accountId,
    limitsResponse?.data,
    handleDailyLimitsChange,
    handleDailyOutgoingLimitChange,
    handleMonthlyLimitsChange,
    handleMonthlyOutgoingLimitChange,
    handleYearlyLimitsChange,
    handleYearlyOutgoingLimitChange,
    handleMinimumBalanceLimitChange,
    handleMinBalanceLimitChange,
    handleMinBalanceFeePerDayChange,
  ]);

  const handleDailyLimitsToggle = (checked: boolean) => {
    handleDailyLimitsChange(checked);
  };

  function buildLimitsPayload() {
    const effectiveFrom = getEffectiveFromTodayUtcMidnight();
    return {
      accountId: accountId!,
      effectiveFrom,
      limits: [
        {
          type: "DAILY",
          value: parseLimitValue(dailyOutgoingLimit) || 0,
          status: dailyLimits,
        },
        {
          type: "MONTHLY",
          value: parseLimitValue(monthlyOutgoingLimit) || 0,
          status: monthlyLimits,
        },
        {
          type: "YEARLY",
          value: parseLimitValue(yearlyOutgoingLimit) || 0,
          status: yearlyLimits,
        },
      ],
      minimumBalanceLimit: {
        applyMinimumBalanceLimit: minimumBalanceLimit,
        minimumBalanceLimit: parseLimitValue(minBalanceLimit) || 0,
        minimumBalanceFeePerDay: parseLimitValue(minBalanceFeePerDay) || 0,
      },
    };
  }

  const submitLimits = async (successMessage: string) => {
    if (!accountId) return;
    try {
      await createOrUpdateLimits(buildLimitsPayload()).unwrap();
      successSnackbar(successMessage);
    } catch (err: unknown) {
      errorSnackbar(
        (err as { data?: { message?: string } })?.data?.message ??
          "Failed to update transaction limits",
      );
    }
  };

  const handleDailyLimitsUpdate = () =>
    submitLimits("Daily limit updated successfully");

  const handleMonthlyLimitsToggle = (checked: boolean) => {
    handleMonthlyLimitsChange(checked);
  };

  const handleMonthlyLimitsUpdate = () =>
    submitLimits("Monthly limit updated successfully");

  const handleYearlyLimitsToggle = (checked: boolean) => {
    handleYearlyLimitsChange(checked);
  };

  const handleYearlyLimitsUpdate = () =>
    submitLimits("Yearly limit updated successfully");

  const handleMinimumBalanceLimitToggle = (checked: boolean) => {
    handleMinimumBalanceLimitChange(checked);
  };

  const handleMinimumBalanceLimitUpdate = () =>
    submitLimits("Minimum balance limit updated successfully");

  const handleUpdateAllTransactionLimits = () =>
    submitLimits("Transaction limits updated successfully");

  const isUpdatingAll = isLimitsSubmitting;

  return {
    isDailyLimitSubmitting: isLimitsSubmitting,
    isMonthlyLimitSubmitting: isLimitsSubmitting,
    isYearlyLimitSubmitting: isLimitsSubmitting,
    isMinBalanceSubmitting: isLimitsSubmitting,
    isUpdatingAll,
    handleDailyLimitsToggle,
    handleDailyLimitsUpdate,
    handleMonthlyLimitsToggle,
    handleMonthlyLimitsUpdate,
    handleYearlyLimitsToggle,
    handleYearlyLimitsUpdate,
    handleMinimumBalanceLimitToggle,
    handleMinimumBalanceLimitUpdate,
    handleUpdateAllTransactionLimits,
  };
}
