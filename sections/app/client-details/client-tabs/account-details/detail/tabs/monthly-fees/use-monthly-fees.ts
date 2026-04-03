"use client";

import {
  useGetMonthlyFeeByAccountQuery,
  useToggleMonthlyFeeMutation,
  useUpdateMonthlyFeeMutation,
} from "@root/services/app/monthly-fee/monthly-fee-api";
import { errorSnackbar, successSnackbar } from "@root/utils";
import { useEffect, useState } from "react";

interface UseMonthlyFeesParams {
  accountId?: string | null;
}

export function useMonthlyFees({ accountId }: UseMonthlyFeesParams) {
  const [applyFees, setApplyFees] = useState(false);
  const [monthlyFee, setMonthlyFee] = useState("");

  const {
    data: monthlyFeeData,
    isLoading,
    error,
  } = useGetMonthlyFeeByAccountQuery(accountId || "", {
    skip: !accountId,
  });

  const [toggleMonthlyFee, { isLoading: isToggling }] =
    useToggleMonthlyFeeMutation();
  const [updateMonthlyFee, { isLoading: isUpdating }] =
    useUpdateMonthlyFeeMutation();

  useEffect(() => {
    if (monthlyFeeData) {
      setApplyFees(monthlyFeeData.monthlyFeeEnabled || false);
      setMonthlyFee(monthlyFeeData.monthlyFee?.toString() || "0");
    }
  }, [monthlyFeeData]);

  const handleToggleChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const enabled = event.target.checked;

    if (!accountId) {
      errorSnackbar("Account ID is missing");
      return;
    }

    try {
      await toggleMonthlyFee({
        accountId,
        enabled,
      }).unwrap();

      setApplyFees(enabled);
      successSnackbar(
        enabled ? "Monthly fees enabled" : "Monthly fees disabled",
      );
    } catch (err: any) {
      errorSnackbar(err?.data?.message ?? "Failed to toggle monthly fees");
    }
  };

  const handleUpdate = async () => {
    if (!accountId) {
      errorSnackbar("Account ID is missing");
      return;
    }

    const feeAmount = parseFloat(monthlyFee);
    if (Number.isNaN(feeAmount) || feeAmount < 0) {
      errorSnackbar("Please enter a valid monthly fee amount");
      return;
    }

    try {
      await updateMonthlyFee({
        accountId,
        monthlyFee: feeAmount,
      }).unwrap();

      successSnackbar("Monthly fee amount updated successfully");
    } catch (err: any) {
      errorSnackbar(err?.data?.message ?? "Failed to update monthly fee");
    }
  };

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const accountCreationDate = formatDate(monthlyFeeData?.accountCreatedAt);
  const monthlyFeeChargingDate = formatDate(
    monthlyFeeData?.upcomingMonthlyFeeChargeDate,
  );
  const currency = monthlyFeeData?.currency || "EUR";

  return {
    applyFees,
    setApplyFees,
    monthlyFee,
    setMonthlyFee,
    isLoading,
    error,
    isToggling,
    isUpdating,
    accountCreationDate,
    monthlyFeeChargingDate,
    currency,
    handleToggleChange,
    handleUpdate,
  };
}
