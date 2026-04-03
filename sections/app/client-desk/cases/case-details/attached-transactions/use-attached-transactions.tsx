"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CaseDetailsData } from "@root/services/app/cases-api/cases-api";
import {
  useAddTransactionsToCaseMutation,
  useGetCaseByIdQuery,
} from "@root/services/app/cases-api/cases-api";
import { useGetTransactionsQuery } from "@root/services/app/transactions/transaction-api";
import { useForm } from "react-hook-form";
import type { AttachedTransaction } from "./attached-transactions.data";
import type { AddCaseTransactionRow } from "@root/sections/app/client-desk/cases/add-case-modal/add-case-transactions-columns";
import { errorSnackbar, successSnackbar } from "@root/utils/snackbar";

const MODAL_PAGE_SIZE = 10;
const ATTACHED_TABLE_PAGE_SIZE = 10;

function mapApiTransactionsToRows(
  transactions: CaseDetailsData["transactions"],
): AttachedTransaction[] {
  if (!transactions?.length) return [];
  return transactions.map((tx: any) => ({
    id: tx.id ?? tx.transactionId ?? "—",
    status: tx.status ?? "—",
    description: tx.description ?? "—",
    counterParty: tx.counterParty ?? tx.beneficiary ?? "—",
    type: tx.type ?? tx.debitCredit ?? "—",
    transferType: tx.transferType ?? tx.currency ?? "—",
    amount: tx.amount != null ? String(tx.amount) : "—",
  }));
}

function mapGetTransactionsToRows(records: any[]): AddCaseTransactionRow[] {
  if (!records?.length) return [];
  return records.map((r: any) => ({
    transactionId: r.transactionId ?? r.id ?? "—",
    transferType: r.transferType ?? r.type ?? "—",
    customer: r.customer ?? r.client ?? "—",
    beneficiary: r.beneficiary ?? "—",
    debitCredit: r.debitCredit ?? r.debitCreditType ?? "—",
    currency: r.currency ?? r.currencyCode ?? "—",
    amount: r.amount ?? r.amountWithCurrency ?? "—",
  }));
}

export interface UseAttachedTransactionsParams {
  caseData?: CaseDetailsData | null;
  caseId?: string;
}

export function useAttachedTransactions({
  caseData,
  caseId: caseIdFromParams,
}: UseAttachedTransactionsParams) {
  const caseId = caseIdFromParams ?? caseData?.id ?? "";
  const clientId = caseData?.clientId ?? "";

  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSearchText, setModalSearchText] = useState("");
  const [modalPage, setModalPage] = useState(1);
  const modalTableRef = useRef<{
    resetRowSelection?: () => void;
    onSelectedRow?: () => { original: AddCaseTransactionRow }[];
  }>(null);

  const attachedRows = useMemo(
    () => mapApiTransactionsToRows(caseData?.transactions ?? []),
    [caseData?.transactions],
  );

  const modalOffset = (modalPage - 1) * MODAL_PAGE_SIZE;
  const transactionsQueryParams = useMemo(
    () => ({
      clientId,
      limit: MODAL_PAGE_SIZE,
      offset: modalOffset,
      ...(modalSearchText?.trim() ? { search: modalSearchText.trim() } : {}),
    }),
    [clientId, modalOffset, modalSearchText],
  );

  const { data: transactionsResponse, isLoading: isModalTransactionsLoading } =
    useGetTransactionsQuery(transactionsQueryParams, {
      skip: !isModalOpen || !clientId,
    });

  const modalTransactionRows = useMemo(() => {
    const records = (transactionsResponse as any)?.data?.records ?? [];
    return mapGetTransactionsToRows(records);
  }, [transactionsResponse]);

  const modalMeta = (transactionsResponse as any)?.data?.meta;
  const modalTotal = modalMeta?.total ?? 0;
  const modalTotalPages = Math.max(
    1,
    modalMeta?.pages ?? Math.ceil(modalTotal / MODAL_PAGE_SIZE),
  );

  const [addTransactionsToCase, { isLoading: isAddingTransactions }] =
    useAddTransactionsToCaseMutation();
  const { refetch: refetchCase } = useGetCaseByIdQuery(caseId, {
    skip: !caseId,
  });

  const modalMethods = useForm({
    defaultValues: {},
  });

  useEffect(() => {
    if (!clientId) setModalPage(1);
  }, [clientId]);

  useEffect(() => {
    if (isModalOpen) modalTableRef.current?.resetRowSelection?.();
  }, [isModalOpen]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleModalSearchChange = (value: string) => {
    setModalSearchText(value ?? "");
    setModalPage(1);
  };

  const handleModalOpen = () => setIsModalOpen(true);

  const handleModalClose = () => {
    setIsModalOpen(false);
    setModalSearchText("");
    setModalPage(1);
  };

  const handleAddTransactions = async () => {
    if (!caseId) {
      errorSnackbar("Case ID is missing. Cannot add transactions.");
      return;
    }
    const selectedRows = modalTableRef.current?.onSelectedRow?.() ?? [];
    const transactionIds = selectedRows
      .map((r) => r.original?.transactionId)
      .filter((id): id is string => Boolean(id && id !== "—"));
    if (!transactionIds.length) {
      errorSnackbar("Please select at least one transaction.");
      return;
    }
    try {
      await addTransactionsToCase({ caseId, transactionIds }).unwrap();
      successSnackbar("Transactions added to case.");
      refetchCase();
      handleModalClose();
    } catch (error: any) {
      const message =
        error?.data?.message ||
        (Array.isArray(error?.data?.errors) && error.data.errors[0]) ||
        "Failed to add transactions";
      errorSnackbar(message);
    }
  };

  return {
    caseId,
    clientId,
    currentPage,
    handlePageChange,
    isModalOpen,
    openModal: handleModalOpen,
    closeModal: handleModalClose,
    handleModalSearchChange,
    modalPage,
    setModalPage,
    modalTableRef,
    modalMethods,
    attachedRows,
    attachedTotalPages: Math.max(
      1,
      Math.ceil(attachedRows.length / ATTACHED_TABLE_PAGE_SIZE),
    ),
    pageSize: ATTACHED_TABLE_PAGE_SIZE,
    modalTransactionRows,
    isModalTransactionsLoading,
    modalTotal,
    modalTotalPages,
    isAddingTransactions,
    handleAddTransactions,
    modalPageSize: MODAL_PAGE_SIZE,
  };
}
