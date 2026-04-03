
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { usePostTransactionAdminCreditDebitMutation } from "@root/services/app/transactions/transaction-api";

interface DebitFormValues {
  transferType: { label: string; value: string } | null;
}

const defaultTransferType = { label: "Admin Transaction", value: "admin_transaction" };

const transferTypeOptions = [
  { label: "Admin Transaction", value: "admin_transaction" }
];

export const useDebit = (accountId?: string | null) => {
  const [amount, setAmount] = useState("");
  const [referenceNumber, setReferenceNumber] = useState("");
  const [description, setDescription] = useState("");

  const methods = useForm<DebitFormValues>({
    defaultValues: {
      transferType: defaultTransferType,
    },
  });

  const transferType = methods.watch("transferType");

  const [postTransaction, { isLoading }] = usePostTransactionAdminCreditDebitMutation();

  const handlePostTransaction = async () => {
    if (!accountId) return;
    try {
      const values = methods.getValues();
      await postTransaction({
        clientAccountId: accountId,
        amount: Number(amount),
        transactionType: values.transferType?.value.toUpperCase() || "ADMIN_TRANSACTION",
        reference: referenceNumber,
        description: description,
        operation: "DEBIT",
      }).unwrap();
      
      toast.success("Transaction posted successfully");
      
      // Reset form
      methods.reset({ transferType: defaultTransferType });
      setAmount("");
      setReferenceNumber("");
      setDescription("");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to post transaction");
    }
  };

  return {
    methods,
    amount,
    setAmount,
    referenceNumber,
    setReferenceNumber,
    description,
    setDescription,
    transferType,
    transferTypeOptions,
    handlePostTransaction,
    isLoading,
  };
};




