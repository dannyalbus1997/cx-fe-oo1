"use client";

import { useMemo } from "react";
import { useFormContext } from "react-hook-form";
import {
  useGetMassPayoutAccountsQuery,
  useGetMassPayoutBeneficiariesQuery,
} from "@root/services/app/mass-payout/mass-payout-api";
import { PAGINATION } from "@root/utils";
import { transferMethodOptionsByCurrency } from "../account-details/account-details.data";
import { FEES } from "../payment-details/add-manually/add-manually.data";

function maskAccountNumber(value: string | undefined): string {
  if (!value?.trim()) return "****";
  if (value.length <= 4) return value;
  return `****${value.slice(-4)}`;
}

const EMPTY_BENEFICIARY_DETAILS: Array<{
  id: string;
  name: string;
  bankName: string;
  accountNumber?: string;
}> = [];

const EMPTY_BENEFICIARY_AMOUNTS: Record<string, string> = {};

export interface ReviewBeneficiaryItem {
  id: string;
  name: string;
  bankName: string;
  accountNumber: string;
  amount: string;
}

export function useReviewSubmit() {
  const { watch } = useFormContext();
  const formValues = watch() ?? {};
  const {
    payoutTitle,
    accountCurrency,
    sourceAccount,
    transferMethod,
    addBeneficiaries,
    massPayoutId,
    paymentType,
    scheduledDate,
    paymentFrequency,
    startDate,
    endDate,
    paymentTime,
  } = formValues;
  const selectedBeneficiariesDetails =
    formValues.selectedBeneficiariesDetails ?? EMPTY_BENEFICIARY_DETAILS;
  const beneficiaryAmounts =
    formValues.beneficiaryAmounts ?? EMPTY_BENEFICIARY_AMOUNTS;

  const { data: accountsData } = useGetMassPayoutAccountsQuery({
    params: { limit: PAGINATION?.PAGE_LIMIT, offset: PAGINATION?.CURRENT_PAGE },
  });

  const { data: uploadBeneficiariesData } = useGetMassPayoutBeneficiariesQuery(
    { id: massPayoutId, params: { limit: 100, offset: 0 } },
    { skip: !massPayoutId || addBeneficiaries !== "uploadFile" }
  );

  const accountInfo = useMemo(() => {
    const records = (accountsData?.data?.records ?? []) as Array<{
      id: string;
      friendlyName: string;
      bankAccountNumber?: string;
      iban?: string;
      currencyCode: string;
      availableBalance?: string;
    }>;
    const selected = records.find((r) => r?.id === sourceAccount);
    if (!selected) return { accountLabel: "", accountNumber: "", currency: accountCurrency ?? "", availableBalance: "" };
    const accountNumber = maskAccountNumber(selected?.bankAccountNumber ?? selected?.iban);
    const curr = selected?.currencyCode ?? accountCurrency ?? "";
    const bal = parseFloat(selected?.availableBalance ?? "0");
    const availableBalance = curr === "GBP" ? `£ ${bal.toLocaleString("en-GB", { minimumFractionDigits: 2 })}` : curr === "EUR" ? `€ ${bal.toLocaleString("en-GB", { minimumFractionDigits: 2 })}` : `${curr} ${bal.toLocaleString("en-GB", { minimumFractionDigits: 2 })}`;
    return {
      accountLabel: selected?.friendlyName ?? "",
      accountNumber,
      currency: curr,
      availableBalance,
    };
  }, [accountsData?.data?.records, sourceAccount, accountCurrency]);

  const paymentMethodLabel = useMemo(() => {
    const raw = transferMethod;
    if (typeof raw === "object" && raw !== null && "label" in raw) {
      return String((raw as { label?: string }).label ?? "");
    }
    const id = typeof raw === "object" && raw !== null && "_id" in raw
      ? (raw as { _id: string })._id
      : typeof raw === "string"
        ? raw
        : "";
    const options = transferMethodOptionsByCurrency?.[accountCurrency as "EUR" | "GBP"] ?? [];
    const option = options.find((o: { _id: string }) => o?._id === id);
    return option?.label ?? id ?? "";
  }, [accountCurrency, transferMethod]);

  const isScheduled = paymentType === "scheduled" || paymentType === "later";

  const scheduledSummary = useMemo(() => {
    if (!isScheduled) return "";
    const parts: string[] = [];
    if (paymentFrequency) parts.push(paymentFrequency.charAt(0).toUpperCase() + paymentFrequency.slice(1));
    if (startDate) parts.push(`Start: ${startDate}`);
    if (endDate) parts.push(`End: ${endDate}`);
    if (paymentTime) parts.push(`Time: ${paymentTime}`);
    if (scheduledDate) parts.push(scheduledDate);
    return parts.filter(Boolean).join(" • ") || "Scheduled";
  }, [isScheduled, paymentFrequency, startDate, endDate, paymentTime, scheduledDate]);

  const beneficiariesList = useMemo((): ReviewBeneficiaryItem[] => {
    if (addBeneficiaries === "uploadFile" && uploadBeneficiariesData?.data?.records?.length) {
      const records = uploadBeneficiariesData.data.records as Array<{
        rowId: string;
        data: Record<string, string>;
      }>;
      return records.map((r) => {
        const amt = r.data["Amount"];
        const amountStr = amt != null && amt !== "" ? `£${(parseFloat(amt) || 0).toFixed(2)}` : "—";
        const accountNum = r.data["Account Number"] ?? r.data["Account No"] ?? r.data["IBAN"] ?? "";
        return {
          id: r.rowId,
          name: [r.data["First Name"], r.data["Last Name"]].filter(Boolean).join(" ").trim() || "—",
          bankName: r.data["Bank Name"] ?? "—",
          accountNumber: accountNum ? maskAccountNumber(accountNum) : "—",
          amount: amountStr,
        };
      });
    }
    const details = selectedBeneficiariesDetails as Array<{
      id: string;
      name: string;
      bankName: string;
      accountNumber?: string;
    }>;
    return details.map((b) => ({
      id: b?.id ?? "",
      name: b?.name ?? "—",
      bankName: b?.bankName ?? "—",
      accountNumber: b?.accountNumber ? maskAccountNumber(b.accountNumber) : "—",
      amount: beneficiaryAmounts[b?.id] ? `£${parseFloat(beneficiaryAmounts[b.id]).toFixed(2)}` : "—",
    }));
  }, [
    addBeneficiaries,
    uploadBeneficiariesData?.data?.records,
    selectedBeneficiariesDetails,
    beneficiaryAmounts,
  ]);

  const paymentSummary = useMemo(() => {
    if (addBeneficiaries === "uploadFile" && uploadBeneficiariesData?.data?.records?.length) {
      const records = uploadBeneficiariesData.data.records as Array<{ data: { Amount?: string } }>;
      const subtotal = records.reduce((sum, r) => sum + (parseFloat(r?.data?.Amount ?? "0") || 0), 0);
      return { subtotal, fees: FEES, total: subtotal + FEES };
    }
    const amounts = beneficiaryAmounts as Record<string, string>;
    const subtotal = Object.values(amounts).reduce((sum, v) => sum + (parseFloat(v) || 0), 0);
    return { subtotal, fees: FEES, total: subtotal + FEES };
  }, [addBeneficiaries, uploadBeneficiariesData?.data?.records, beneficiaryAmounts]);

  return {
    payoutTitle,
    accountInfo,
    paymentMethodLabel,
    paymentType: paymentType ?? "instantly",
    isScheduled,
    scheduledSummary,
    beneficiariesList,
    beneficiariesCount: beneficiariesList.length,
    paymentSummary,
  };
}
