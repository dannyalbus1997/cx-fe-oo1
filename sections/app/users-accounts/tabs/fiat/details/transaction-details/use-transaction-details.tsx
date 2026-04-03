"use client";
import { useMemo } from "react";
import { GBP, EUR } from "@root/images";

const formatMethod = (method?: string, fallback?: string): string => {
    return method?.replace(/_/g, " ") || fallback?.replace(/_/g, " ") || "-";
};

const formatAmount = (amount?: string, currency?: string, amountWithCurrency?: string): string => {
    if (amountWithCurrency) return amountWithCurrency;
    if (amount && currency) {
        return `${currency} ${amount.replace(/[+-]/g, "")}`;
    }
    return amount || "-";
};

const getFlagImage = (currencyCode?: string) => {
    if (currencyCode === "GBP") return GBP;
    if (currencyCode === "EUR") return EUR;
    return GBP;
};

const useTransactionDetails = (transactionDetails: any, isLoading: boolean) => {
    const data = transactionDetails?.data;

    const isDebit = useMemo(
        () =>
            data?.debitCredit?.toLowerCase() === "debit" ||
            data?.transferType?.debitCredit?.toLowerCase() === "debit",
        [data?.debitCredit, data?.transferType?.debitCredit]
    );

    const isCredit = useMemo(
        () =>
            data?.debitCredit?.toLowerCase() === "credit" ||
            data?.transferType?.debitCredit?.toLowerCase() === "credit",
        [data?.debitCredit, data?.transferType?.debitCredit]
    );

    const transferMethod = useMemo(
        () => formatMethod(data?.transferType?.method, data?.transferTypeFlat),
        [data?.transferType?.method, data?.transferTypeFlat]
    );

    const amountDisplay = useMemo(
        () =>
            formatAmount(
                data?.amount,
                data?.currency,
                data?.transferType?.amountWithCurrency
            ),
        [data?.amount, data?.currency, data?.transferType?.amountWithCurrency]
    );

    const currencyCode = useMemo(
        () => data?.currency || data?.transferType?.currency,
        [data?.currency, data?.transferType?.currency]
    );

    const flagImage = useMemo(
        () => getFlagImage(currencyCode),
        [currencyCode]
    );

    const debitCreditLabel = useMemo(
        () => data?.debitCredit || data?.transferType?.debitCredit || "-",
        [data?.debitCredit, data?.transferType?.debitCredit]
    );

    const purposeDescription = useMemo(
        () => data?.purposeOfPayment?.description,
        [data?.purposeOfPayment?.description]
    );

    const purposeCategory = useMemo(
        () => data?.purposeOfPayment?.category?.replace(/_/g, " "),
        [data?.purposeOfPayment?.category]
    );

    const showDescription = purposeDescription && purposeDescription !== "-";
    const showPurpose = data?.purposeOfPayment?.category;

    return {
        data,
        isDebit,
        isCredit,
        flagImage,
        isLoading,
        showPurpose,
        currencyCode,
        amountDisplay,
        transferMethod,
        showDescription,
        purposeCategory,
        debitCreditLabel,
        purposeDescription,
    };
};

export default useTransactionDetails;

