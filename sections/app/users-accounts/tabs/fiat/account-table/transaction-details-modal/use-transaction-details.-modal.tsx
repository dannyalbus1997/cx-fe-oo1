import { useMemo } from "react";
import { getStatusColor } from "./transaction-details-modal.data";
import type { TransactionDetailsModalProps } from "./transaction-details-modal.interface";

export const useTransactionDetailsModal = (transaction: TransactionDetailsModalProps["transaction"]) => {
    const transactionData = transaction?.data;

    const isReceived = useMemo(
        () =>
            transactionData?.debitCredit?.toLowerCase() === "credit" ||
            transactionData?.transferType?.debitCredit?.toLowerCase() === "credit",
        [transactionData?.debitCredit, transactionData?.transferType?.debitCredit]
    );

    const isSent = useMemo(
        () =>
            transactionData?.debitCredit?.toLowerCase() === "debit" ||
            transactionData?.transferType?.debitCredit?.toLowerCase() === "debit" ||
            transactionData?.transferTypeFlat?.toUpperCase() === "TRANSFER",
        [
            transactionData?.debitCredit,
            transactionData?.transferType?.debitCredit,
            transactionData?.transferTypeFlat,
        ]
    );

    const statusColor = useMemo(
        () => getStatusColor(transactionData?.status),
        [transactionData?.status]
    );

    const showImportantMessage = useMemo(
        () =>
            isSent &&
            (transactionData?.status?.toLowerCase() === "in_progress" ||
                transactionData?.status?.toLowerCase() === "pending"),
        [isSent, transactionData?.status]
    );

    const bic = transactionData?.beneficiaryDetails?.bic || "-";
    const iban = transactionData?.beneficiaryDetails?.iban || "-";
    const accountNumber = transactionData?.beneficiaryDetails?.accountNumber || "-";

    const beneficiaryName =
        transactionData?.beneficiaryDetails?.name ||
        transactionData?.beneficiary ||
        "-";
    const senderName =
        transactionData?.senderDetail?.customer ||
        transactionData?.customer ||
        "-";

    const amountWithCurrency =
        transactionData?.transferType?.amountWithCurrency ||
        (transactionData?.amount && transactionData?.currency
            ? `${transactionData.currency} ${transactionData.amount.replace(/[+-]/g, "")}`
            : transactionData?.amount || "-");

    return {
        bic,
        iban,
        isSent,
        senderName,
        isReceived,
        statusColor,
        accountNumber,
        transactionData,
        beneficiaryName,
        amountWithCurrency,
        showImportantMessage,
    };
};
