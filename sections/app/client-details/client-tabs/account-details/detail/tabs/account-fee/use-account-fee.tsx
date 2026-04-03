"use client";

import { useState, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  useGetAccountIntegrationFeeByAccountIdQuery,
  useUpdateAccountIntegrationFeeMutation,
} from "@root/services/app/settings/account-integration-fee/account-integration-fee-api";
import type { FeePlanItem } from "@root/services/app/settings/account-integration-fee/account-integration-fee-api";
import { errorSnackbar, successSnackbar } from "@root/utils/snackbar";

export interface FeePlanItemOption {
  label: string;
  value: FeePlanItem;
}

export interface AccountFeeFormValues {
  feePlanItem: FeePlanItemOption | null;
}

export function formatFeeAppliedDate(dateStr: string | null): string {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr);
    return isNaN(d.getTime())
      ? dateStr
      : d.toLocaleString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
  } catch {
    return dateStr;
  }
}

export function statusLabel(status: string): string {
  if (status === "DEDUCTED") return "Deducted";
  if (status === "PENDING") return "Pending";
  if (status === "NONE") return "None";
  return status || "—";
}

export function statusType(status: string): "success" | "warning" | "default" {
  if (status === "DEDUCTED") return "success";
  if (status === "PENDING") return "warning";
  return "default";
}

interface UseAccountFeeParams {
  accountId?: string | null;
}

export function useAccountFee({ accountId }: UseAccountFeeParams) {
  const [applyFees, setApplyFees] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  const {
    data: apiResponse,
    isLoading,
    refetch,
  } = useGetAccountIntegrationFeeByAccountIdQuery(accountId ?? "", {
    skip: !accountId,
  });

  const [updateAccountIntegrationFee, { isLoading: isUpdating }] =
    useUpdateAccountIntegrationFeeMutation();

  const apiData = apiResponse?.data ?? null;

  const feePlanOptions: FeePlanItemOption[] = useMemo(() => {
    const items = apiData?.feePlan?.feePlanItems ?? [];
    return items.map((item: any) => ({
      label: `${item.currencyCode} - ${item.feeAmount}`,
      value: item,
    }));
  }, [apiData?.feePlan?.feePlanItems]);

  const defaultSelectedOption: FeePlanItemOption | null = useMemo(() => {
    if (!apiData?.feeAmount || !feePlanOptions.length)
      return feePlanOptions[0] ?? null;
    const match = feePlanOptions.find(
      (opt) => opt.value.feeAmount === apiData.feeAmount,
    );
    return match ?? feePlanOptions[0] ?? null;
  }, [apiData?.feeAmount, feePlanOptions]);

  const methods = useForm<AccountFeeFormValues>({
    defaultValues: {
      feePlanItem: null,
    },
  });

  useEffect(() => {
    if (defaultSelectedOption && feePlanOptions.length) {
      methods.reset({ feePlanItem: defaultSelectedOption });
    }
  }, [
    defaultSelectedOption?.value.currencyCode,
    defaultSelectedOption?.value.feeAmount,
    feePlanOptions.length,
  ]);

  useEffect(() => {
    if (apiData?.intgFeeEnabled != null) {
      setApplyFees(apiData.intgFeeEnabled);
    }
  }, [apiData?.intgFeeEnabled]);

  const selectedFeePlanItem = methods.watch("feePlanItem");
  const displayFeeAmount =
    selectedFeePlanItem?.value?.feeAmount ?? apiData?.feeAmount ?? 0;
  const displayCurrency = selectedFeePlanItem?.value?.currencyCode ?? "";

  const handleToggleChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const checked = event.target.checked;
    if (!accountId) return;
    const previous = applyFees;
    setApplyFees(checked);
    if (!checked) {
      setIsApplied(false);
    }
    try {
      const feePlanId = apiData?.feePlanId ?? apiData?.feePlan?.id;
      await updateAccountIntegrationFee({
        accountId,
        body: {
          ...(feePlanId ? { feePlanId } : {}),
          intgFeeEnabled: checked,
        },
      }).unwrap();
      successSnackbar("Integration fee status updated");
      await refetch();
    } catch (error: any) {
      setApplyFees(previous);
      const message =
        error?.data?.message ??
        (Array.isArray(error?.data?.errors) && error?.data?.errors?.[0]) ??
        "Failed to update integration fee status";
      errorSnackbar(message);
    }
  };

  const handleApplyChanges = async () => {
    if (!accountId) return;
    try {
      const feePlanId = apiData?.feePlanId ?? apiData?.feePlan?.id;
      await updateAccountIntegrationFee({
        accountId,
        body: {
          ...(feePlanId ? { feePlanId } : {}),
          intgFeeEnabled: applyFees,
        },
      }).unwrap();
      successSnackbar("Account integration fee updated successfully");
      await refetch();
    } catch (error: any) {
      const message =
        error?.data?.message ??
        (Array.isArray(error?.data?.errors) && error?.data?.errors?.[0]) ??
        "Failed to update account integration fee";
      errorSnackbar(message);
    }
  };

  const handleCancel = () => {
    setApplyFees(false);
    setIsApplied(false);
  };

  return {
    accountId,
    methods,
    applyFees,
    isApplied,
    feePlanOptions,
    displayFeeAmount,
    displayCurrency,
    feePlanName: apiData?.feePlan?.name ?? "—",
    intgFeeStatus: apiData?.intgFeeStatus ?? "NONE",
    feeDeductedAt: apiData?.feeDeductedAt ?? null,
    handleToggleChange,
    handleApplyChanges,
    handleCancel,
    isLoading,
    isUpdating,
  };
}
