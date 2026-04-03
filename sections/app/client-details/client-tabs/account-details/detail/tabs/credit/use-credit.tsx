

"use client";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { usePostTransactionAdminCreditDebitMutation } from "@root/services/app/transactions/transaction-api";

interface CreditFormValues {
  transferType: { label: string; value: string } | null;
  amount: string;
  referenceNumber: string;
  senderBankName: string;
  description: string;
  feesApply: boolean;
  senderName: string;
  senderBankAddress: string;
  senderAddress: string;             
  senderBankBIC: string;
  senderAccount: string;
}

const defaultTransferType = {
  label: "Admin Transaction",
  value: "admin_transaction",
};

const defaultValues: CreditFormValues = {
  transferType: defaultTransferType,
  amount: "",
  referenceNumber: "",
  senderBankName: "",
  description: "",
  feesApply: false,
  senderName: "",
  senderBankAddress: "",
  senderAddress: "",
  senderBankBIC: "",
  senderAccount: "",
};

const transferTypeOptions = [
  { label: "Admin Transaction", value: "admin_transaction" },
  // { label: "Incoming Funds", value: "incoming_funds" },
];

export const useCredit = (accountId?: string | null) => {
  const methods = useForm<CreditFormValues>({ defaultValues });

  const transferType = methods.watch("transferType");
  const amount = methods.watch("amount");
  // Incoming Funds 

  const isIncomingFunds = transferType?.value === "incoming_funds";

  const handleCancel = () => {
    methods.reset(defaultValues);
  };

  const [postTransaction, { isLoading }] = usePostTransactionAdminCreditDebitMutation();

  const handlePostTransaction = async () => {
    if (!accountId) return;
    try {
      const values = methods.getValues();
      await postTransaction({
        clientAccountId: accountId,
        amount: Number(values.amount),
        transactionType: values.transferType?.value.toUpperCase() || "ADMIN_TRANSACTION",
        reference: values.referenceNumber,
        description: values.description,
        operation: "CREDIT",
        // Incoming Funds payload – commented out
        // ...(isIncomingFunds ? {
        //   senderBankName: values.senderBankName,
        //   feesApply: values.feesApply,
        //   senderName: values.senderName,
        //   senderBankAddress: values.senderBankAddress,
        //   senderAddress: values.senderAddress,
        //   senderBa nkBIC: values.senderBankBIC,
        //   senderAccount: values.senderAccount,
        // } : {})
      }).unwrap();
      
      toast.success("Transaction posted successfully");
      methods.reset(defaultValues);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to post transaction");
    }
  };

  const isPostDisabled =
    !transferType ||
    !amount ||
    !accountId ||
    isLoading;
    // Incoming Funds validation – commented out
    // || (isIncomingFunds && (!senderName || !senderBankBIC || !senderAccount));

  return {
    methods,
    transferTypeOptions,
    isIncomingFunds,
    handleCancel,
    handlePostTransaction,
    isLoading,
    isPostDisabled,
  };
};

