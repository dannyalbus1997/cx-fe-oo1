"use client";

import { useMemo } from "react";
import { useFormContext } from "react-hook-form";
import { useAccountDetails } from "../account-details/use-account-details";
import { transferMethodOptionsByCurrency } from "../account-details/account-details.data";
import type { SelectedAccountSummaryData } from "./selected-account-summary.interface";

export function useSelectedAccountSummary(): SelectedAccountSummaryData | null {
  const { watch } = useFormContext();
  const transferMethodValue = watch("transferMethod");
  const { filteredAccounts, sourceAccount, accountCurrency } = useAccountDetails();

  return useMemo((): SelectedAccountSummaryData | null => {
    const selected = filteredAccounts?.find((a) => a?.value === sourceAccount);
    if (!selected) return null;

    const raw = transferMethodValue;
    let paymentMethod = "—";
    if (typeof raw === "object" && raw !== null && "label" in raw) {
      paymentMethod = String((raw as { label: string }).label);
    } else {
      const id = typeof raw === "object" && raw !== null && "_id" in raw ? (raw as { _id: string })._id : raw;
      const options = transferMethodOptionsByCurrency?.[accountCurrency as keyof typeof transferMethodOptionsByCurrency];
      paymentMethod = options?.find((o) => o?._id === id)?.label ?? (typeof id === "string" ? id : "—");
    }

    return {
      accountLabel: selected.label,
      accountNumber: selected.accountNumber,
      paymentMethod,
      balance: selected.balance,
    };
  }, [filteredAccounts, sourceAccount, accountCurrency, transferMethodValue]);
}
