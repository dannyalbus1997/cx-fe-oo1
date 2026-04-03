"use client";
import { useCallback, useState, useEffect, useMemo } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { PAGINATION } from "@root/utils/constants";
import { getDropdownOptions } from "./account-table.data";
import { downloadFile } from "@root/utils/helper/download-file";
import type { AccountTableParams } from "./account-table-filters/account-table-filters.interface";
import { useGetTransactionsByAccountQuery, useGetTransactionsDetailsByIdQuery, useLazyTransactionAccountDetailsDownloadQuery } from "@root/services/app/users-accounts/users-accounts.api";

export const useAccountTable = (selectedCard: any) => {
  const router = useRouter();
  const [selectedTransaction, setSelectedTransaction] =
    useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOpenFilterDrawer, setIsOpenFilterDrawer] = useState(false);

  const [params, setParams] = useState<AccountTableParams>({
    accountId: selectedCard?.id,
    search: undefined,
    limit: PAGINATION?.PAGE_LIMIT,
    offset: PAGINATION?.CURRENT_PAGE,
  });

  useEffect(() => {
    if (selectedCard?.id) {
      setParams((prev) => ({
        ...prev,
        accountId: selectedCard.id,
        offset: PAGINATION?.CURRENT_PAGE,
      }));
    }
  }, [selectedCard?.id]);

  const { data: transactions, isLoading, isError, isSuccess, isFetching } = useGetTransactionsByAccountQuery({
    params: {
      accountId: params?.accountId,
      search: params?.search ?? undefined,
      limit: params?.limit,
      offset: params?.offset,
      status: params?.status ?? undefined,
      transferDirection: params?.transferDirection ?? undefined,
      dateFrom: params?.dateFrom ?? undefined,
      dateTo: params?.dateTo ?? undefined,
    },
  }, { skip: !params?.accountId || !selectedCard?.id });

  const transactionsData = transactions?.data?.records;
  const meta = transactions?.data?.meta;
  const currentPage: number = meta?.page ?? 1;
  const totalRecords: number = meta?.total ?? 0;
  const limit: number = meta?.limit ?? params?.limit ?? PAGINATION?.PAGE_LIMIT;
  const totalPages: number = totalRecords > 0 ? Math.ceil(totalRecords / limit) : 0;

  const [triggerDownload] = useLazyTransactionAccountDetailsDownloadQuery();
  const { data: transactionsDetails, isLoading: isTransactionsDetailsLoading } = useGetTransactionsDetailsByIdQuery({
    id: selectedTransaction,
  }, { skip: !selectedTransaction });


  const handlePageChange = useCallback((page: number) => {
    setParams((prev) => {
      const currentLimit = prev.limit;
      const offset = (page - 1) * currentLimit;
      return {
        ...prev,
        offset,
      };
    });
  }, []);

  const handleSearch = (search: string) => {
    setParams((prev: any) => ({
      ...prev,
      search: search === '' ? undefined : search,
      offset: PAGINATION?.CURRENT_PAGE,
    }));
  };

  const handleTransactionClick = useCallback((id: string) => {
    setSelectedTransaction(id);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedTransaction(null);
  }, []);

  const handleDownload = useCallback(async () => {
    if (!selectedTransaction || !transactionsDetails?.data) return;

    try {
      const transactionData = transactionsDetails.data;
      const content = `Transaction Details\n\nTransaction ID: ${transactionData?.transactionId || selectedTransaction}\nTransfer Type: ${transactionData?.transferTypeFlat || transactionData?.transferType?.method || "-"}\nAmount: ${transactionData?.transferType?.amountWithCurrency || transactionData?.amount || "-"}\nStatus: ${transactionData?.status || "-"}\nAccount: ${transactionData?.beneficiaryDetails?.accountNumber || "-"}\nCreated Date: ${transactionData?.createdAt || "-"}\nClosing Balance: ${transactionData?.amount || "-"}`;

      const blob = new Blob([content], { type: "text/plain" });
      downloadFile(blob, `transaction-${transactionData?.transactionId || selectedTransaction}.txt`, "text/plain");
    } catch {
      // Handle download error silently or show toast notification
    }
  }, [selectedTransaction, transactionsDetails]);


  const handleNavigateToAccount = useCallback((transactionId: string) => {
    router?.push(`/accounts/details?transactionId=${transactionId}`);
  }, [router]);

  const handleDownloadExcel = useCallback(async (closeMenu: () => void) => {
    if (!params?.accountId) {
      toast.error("Account ID is required");
      closeMenu();
      return;
    }

    try {
      const blob = (await triggerDownload({
        params: {
          accountId: params.accountId,
          format: "excel",
        },
      }).unwrap()) as Blob;

      downloadFile(blob, `account-transactions-${params.accountId}.xlsx`, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      toast.success("Excel file downloaded successfully!");
    } catch {
      toast.error("Failed to download Excel file. Please try again.");
    } finally {
      closeMenu();
    }
  }, [params?.accountId, triggerDownload]);

  const handleDownloadPDF = useCallback(async (closeMenu: () => void) => {
    if (!params?.accountId) {
      toast.error("Account ID is required");
      closeMenu();
      return;
    }

    try {
      const blob = (await triggerDownload({
        params: {
          accountId: params.accountId,
          format: "pdf",
        },
      }).unwrap()) as Blob;

      downloadFile(blob, `account-transactions-${params.accountId}.pdf`, "application/pdf");
      toast.success("PDF file downloaded successfully!");
    } catch {
      toast.error("Failed to download PDF file. Please try again.");
    } finally {
      closeMenu();
    }
  }, [params?.accountId, triggerDownload]);

  const dropdownOptions = useMemo(() =>
    getDropdownOptions(handleDownloadExcel, handleDownloadPDF),
    [handleDownloadExcel, handleDownloadPDF]
  );

  return {
    limit,
    params,
    isError,
    isLoading,
    setParams,
    isSuccess,
    isFetching,
    totalPages,
    isModalOpen,
    currentPage,
    totalRecords,
    handleSearch,
    handleDownload,
    dropdownOptions,
    handleCloseModal,
    handlePageChange,
    transactionsData,
    handleDownloadPDF,
    isOpenFilterDrawer,
    transactionsDetails,
    handleDownloadExcel,
    selectedTransaction,
    setIsOpenFilterDrawer,
    handleTransactionClick,
    handleNavigateToAccount,
    isTransactionsDetailsLoading,
  };
};
