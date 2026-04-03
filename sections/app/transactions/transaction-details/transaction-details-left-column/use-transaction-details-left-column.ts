"use client";

import { useState, useEffect, useMemo } from "react";
import { GBP, EUR } from "@root/images";
import {
  isComplianceOptionDisabled,
  getFirstEnabledComplianceStatus,
  COMPLIANCE_STATUS_TO_API,
} from "./data";
import type { ComplianceStatusOption } from "./data";
import { useExecuteTransactionActionMutation } from "@root/services/app/transactions/transaction-api";
import toast from "react-hot-toast";

const DEFAULT_COMPLIANCE_STATUS: ComplianceStatusOption = "On Hold";

export interface UseTransactionDetailsLeftColumnParams {
  transactionData: any;
  transactionId?: string;
}

export function useTransactionDetailsLeftColumn({
  transactionData,
  transactionId,
}: UseTransactionDetailsLeftColumnParams) {
  const [complianceStatus, setComplianceStatus] = useState<ComplianceStatusOption>(DEFAULT_COMPLIANCE_STATUS);
  const [sendEmail, setSendEmail] = useState(true);
  const [comment, setComment] = useState("");
  const [clientComment, setClientComment] = useState("");
  const [commentError, setCommentError] = useState<string | null>(null);
  const [clientCommentError, setClientCommentError] = useState<string | null>(null);

  const [executeAction, { isLoading: isExecuting }] = useExecuteTransactionActionMutation();

  const {
    sender,
    receiver,
    transaction,
    
    // status: transactionStatus,
  } = transactionData?.data ?? {};

  const transactionStatus = transaction?.status;

  const firstEnabledStatus = useMemo(
    () => getFirstEnabledComplianceStatus(transactionStatus),
    [transactionStatus]
  );

  const effectiveActiveStatus = useMemo(
    () =>
      isComplianceOptionDisabled(complianceStatus, transactionStatus)
        ? firstEnabledStatus
        : complianceStatus,
    [complianceStatus, transactionStatus, firstEnabledStatus]
  );

  const normalizedStatus = useMemo(
    () => (transactionStatus ?? "").trim().toUpperCase().replace(/\s+/g, "_"),
    [transactionStatus]
  );

  const isKytUnderReview = normalizedStatus === "ON_HOLD_COMPLIANCE" || normalizedStatus === "PENDING_COMPLIANCE";
  const isRejectedOrFailed = normalizedStatus === "REJECTED" || normalizedStatus === "FAILED" || normalizedStatus === "DECLINED";
  const isCompletedOrProcessing = [
    "COMPLETED",
    "COMPLETE",
    "PENDING_SP",
    "PROVIDER_PENDING",
    "PROCESSING",
  ].includes(normalizedStatus);

  const currencyIcon = transaction?.currency?.toUpperCase() === "EUR" ? EUR : GBP;
  const currencyLabel = transaction?.currency?.toUpperCase() === "EUR" ? "EUR" : "GBP";

  useEffect(() => {
    if (isComplianceOptionDisabled(complianceStatus, transactionStatus)) {
      setComplianceStatus(getFirstEnabledComplianceStatus(transactionStatus));
    }
  }, [transactionStatus, complianceStatus, setComplianceStatus]);

  const handleExecuteAction = async () => {
    if (!transactionId) return;
    try {
      const body = {
        complianceStatus: COMPLIANCE_STATUS_TO_API[complianceStatus],
        officialComment: comment || "",
        commentForClient: sendEmail ? clientComment || "" : "",
        sendNotificationToClient: true,
      };
      await executeAction({ transactionId, body }).unwrap();
      toast.success("Action completed successfully");
    } catch (err: any) {
      toast.error(err?.data?.message ?? "Failed to execute action");
    }
  };

  const handleExecuteClick = () => {
    const trimmedComment = comment?.trim() ?? "";
    const trimmedClientComment = clientComment?.trim() ?? "";

    let hasError = false;

    if (!trimmedComment) {
      setCommentError("Official comment is required");
      hasError = true;
    } else {
      setCommentError(null);
    }

    if (!trimmedClientComment) {
      setClientCommentError("Comment for client is required");
      hasError = true;
    } else {
      setClientCommentError(null);
    }

    if (hasError) return;

    handleExecuteAction();
  };

  return {
    // Data from transaction
    sender,
    receiver,
    transaction,
    transactionStatus,
    // Form state
    complianceStatus,
    setComplianceStatus,
    sendEmail,
    setSendEmail,
    comment,
    setComment,
    clientComment,
    setClientComment,
    commentError,
    setCommentError,
    clientCommentError,
    setClientCommentError,
    // Derived / computed
    effectiveActiveStatus,
    isKytUnderReview,
    isRejectedOrFailed,
    isCompletedOrProcessing,
    currencyIcon,
    currencyLabel,
    // Actions
    handleExecuteClick,
    isExecuting,
  };
}
