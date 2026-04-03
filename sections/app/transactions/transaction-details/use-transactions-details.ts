"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import {
  useAttachTransactionTagsMutation,
  useGetTransactionByIdQuery,
  useLazyGetTransactionDownloadPdfQuery,
} from "@root/services/app/transactions/transaction-api";


export function useTransactionsDetails() {
  const [isAttachTagsOpen, setIsAttachTagsOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [tagName, setTagName] = useState("");

  const params = useParams();
  const transactionId = params.id as string | undefined;

  const { data: transactionData, isLoading: isTransactionLoading } =
    useGetTransactionByIdQuery(transactionId as string, {
      skip: !transactionId,
    });

  const [attachTransactionTags, { isLoading: isAttachingTags }] =
    useAttachTransactionTagsMutation();

  const [downloadTransactionPdf] = useLazyGetTransactionDownloadPdfQuery();

  const handleAttachTags = async () => {
    if (!transactionId || !category || !tagName) return;
    const body = {
      transactionId,
      category,
      tagName,
    };
    try {
      await attachTransactionTags(body).unwrap();
      toast.success("Tags attached to transaction successfully");
      setCategory("");
      setTagName("");
    } catch (err: any) {
      const msg =
        err?.data?.errors?.length > 0
          ? err.data.errors.join(" ")
          : (err?.data?.message ?? "Failed to attach tags");
      toast.error(msg);
    }
  };

  const handleDownloadPDF = async () => {
    if (!transactionId) {
      toast.error("Transaction ID not found");
      return;
    }

    try {
      const blob = await downloadTransactionPdf(transactionId).unwrap();

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `transaction-${transactionId}-receipt.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Transaction receipt downloaded successfully");
    } catch (err: any) {
      const msg =
        err?.data?.message ??
        err?.error ??
        "Failed to download transaction receipt";
      toast.error(msg);
    }
  };

  return {
    transactionId,
    transactionData,
    isTransactionLoading,
    isAttachTagsOpen,
    setIsAttachTagsOpen,
    category,
    setCategory,
    tagName,
    setTagName,
    handleDownloadPDF,
    handleAttachTags,
    isAttachingTags,
  };
}
