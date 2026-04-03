import { useCreateOpenPaydAccountMutation } from "@root/services/app/openpayd/openpayd-api";
import type { ServiceProvider } from "@root/services/app/service-provider/service-provider-api";
import {
  useGetTransactionsByAccountQuery,
  useLazyTransactionAccountDetailsDownloadQuery,
} from "@root/services/app/users-accounts/users-accounts.api";
import { errorSnackbar, successSnackbar } from "@root/utils/snackbar";
import { downloadFile } from "@root/utils/helper/download-file";
import dayjs from "dayjs";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import {
  createDownloadOptions,
  mapTransactionToTableRow,
  mapTransferTypeToDirection,
  TRANSACTIONS_PAGE_SIZE,
} from "./create-account.data";

interface UseCreateAccountProps {
  initialShowForm?: boolean;
  onAccountCreated?: () => void;
  onCancel?: () => void;
  onShowForm?: () => void;
  createAccountMethods: UseFormReturn<any>;
  closeAccountMethods: UseFormReturn<any>;
  filterMethods: UseFormReturn<any>;
}

export const useCreateAccount = ({
  initialShowForm = false,
  onAccountCreated,
  onCancel,
  onShowForm,
  createAccountMethods,
  closeAccountMethods,
  filterMethods,
}: UseCreateAccountProps) => {
  const [showForm, setShowForm] = useState(initialShowForm);
  const [formType, setFormType] = useState<"create" | "close" | null>(
    initialShowForm ? "create" : null,
  );
  const [selectedAccount, setSelectedAccount] = useState<"EUR" | "GBP">("EUR");
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(
    null,
  );
  const [selectedTab, setSelectedTab] = useState<
    "Clear Junction" | "Openpayd" | "Fiat Republic"
  >("Clear Junction");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const isInternalInteraction = useRef(false);
  const [createOpenPaydAccount, { isLoading: isCreating }] =
    useCreateOpenPaydAccountMutation();
  const searchParams = useSearchParams();

  const [transactionSearch, setTransactionSearch] = useState("");
  const transactionSearchRef = useRef("");
  const setTransactionSearchWithRef = useCallback(
    (value: string | ((prev: string) => string)) => {
      const next =
        typeof value === "function"
          ? value(transactionSearchRef.current)
          : value;
      transactionSearchRef.current = next;
      setTransactionSearch(next);
    },
    [],
  );
  const [appliedTransactionSearch, setAppliedTransactionSearch] = useState("");
  const [appliedFilters, setAppliedFilters] = useState<{
    status: { _id?: string; label?: string } | null;
    transferType: { _id?: string; label?: string } | null;
    dateFrom: unknown;
    dateTo: unknown;
  } | null>(null);
  const [filterResetKey, setFilterResetKey] = useState(0);

  const transactionsQueryParams = useMemo(() => {
    if (!selectedAccountId) return null;
    const params: Record<string, string | number> = {
      accountId: selectedAccountId,
      limit: TRANSACTIONS_PAGE_SIZE,
      offset: (currentPage - 1) * TRANSACTIONS_PAGE_SIZE,
      meta: "true",
    };
    const searchVal = appliedTransactionSearch.trim();
    if (searchVal) params.search = searchVal;
    if (appliedFilters?.status?._id) params.status = appliedFilters.status._id;
    if (appliedFilters?.transferType) {
      params.transferDirection = mapTransferTypeToDirection(
        appliedFilters.transferType,
      ) as string;
    }
    if (appliedFilters?.dateFrom) {
      params.dateFrom = dayjs(appliedFilters.dateFrom as string | Date).format(
        "YYYY-MM-DD",
      );
    }
    if (appliedFilters?.dateTo) {
      params.dateTo = dayjs(appliedFilters.dateTo as string | Date).format(
        "YYYY-MM-DD",
      );
    }
    return { params };
  }, [selectedAccountId, appliedTransactionSearch, appliedFilters, currentPage]);

  const {
    data: transactionsResponse,
    isLoading: isTransactionsLoading,
    isError: isTransactionsError,
    isSuccess: isTransactionsSuccess,
    isFetching: isTransactionsFetching,
  } = useGetTransactionsByAccountQuery(
    transactionsQueryParams ?? { params: {} },
    { skip: !transactionsQueryParams },
  );

  const transactionTableData = useMemo(() => {
    if (!transactionsResponse) return [];

    // Support multiple possible response shapes:
    // 1) { data: { records: [...], meta } }
    // 2) { data: [...] }
    // 3) { data: { transactions: [...] } }
    // 4) { data: { content: [...] } }
    // 5) Direct array or other legacy shapes

    const container = (transactionsResponse as any)?.data ?? transactionsResponse;

    const list =
      Array.isArray(container)
        ? container
        : (Array.isArray(container?.records)
            ? container.records
            : container?.transactions ??
              container?.data ??
              container?.content ??
              []);

    return (Array.isArray(list) ? list : []).map(mapTransactionToTableRow);
  }, [transactionsResponse]);

  const totalPages = useMemo(() => {
    const meta = (transactionsResponse as any)?.data?.meta;
    if (!meta?.total || !meta?.limit) return 1;
    return Math.max(1, Math.ceil(meta.total / meta.limit));
  }, [transactionsResponse]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const [triggerTransactionDownload] =
    useLazyTransactionAccountDetailsDownloadQuery();

  const getDownloadParams = useCallback(
    (format: "excel" | "pdf") => {
      return {
        accountId: selectedAccountId!,
        format,
        limit: TRANSACTIONS_PAGE_SIZE,
        offset: 0,
        meta: "true",
        filename: "transactions",
        ...(appliedTransactionSearch.trim()
          ? { search: appliedTransactionSearch.trim() }
          : {}),
        ...(appliedFilters?.status?._id
          ? { status: appliedFilters.status._id }
          : {}),
        ...(appliedFilters?.transferType
          ? {
              transferDirection: mapTransferTypeToDirection(
                appliedFilters.transferType,
              ),
            }
          : {}),
        ...(appliedFilters?.dateFrom
          ? {
              dateFrom: dayjs(appliedFilters.dateFrom as string | Date).format(
                "YYYY-MM-DD",
              ),
            }
          : {}),
        ...(appliedFilters?.dateTo
          ? {
              dateTo: dayjs(appliedFilters.dateTo as string | Date).format(
                "YYYY-MM-DD",
              ),
            }
          : {}),
      };
    },
    [selectedAccountId, appliedTransactionSearch, appliedFilters],
  );

  const handleDownloadExcel = useCallback(
    async (closeMenu: () => void) => {
      if (!selectedAccountId) {
        errorSnackbar("Please select an account first");
        closeMenu();
        return;
      }
      try {
        const blob = (await triggerTransactionDownload({
          params: getDownloadParams("excel"),
        }).unwrap()) as Blob;
        const fileName = `transactions-${selectedAccountId}-${dayjs().format("YYYY-MM-DD")}.xlsx`;
        downloadFile(
          blob,
          fileName,
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        );
        successSnackbar("Excel file downloaded successfully");
      } catch {
        errorSnackbar("Failed to download Excel file. Please try again.");
      } finally {
        closeMenu();
      }
    },
    [selectedAccountId, getDownloadParams, triggerTransactionDownload],
  );

  const handleDownloadPDF = useCallback(
    async (closeMenu: () => void) => {
      if (!selectedAccountId) {
        errorSnackbar("Please select an account first");
        closeMenu();
        return;
      }
      try {
        const blob = (await triggerTransactionDownload({
          params: getDownloadParams("pdf"),
        }).unwrap()) as Blob;
        const fileName = `transactions-${selectedAccountId}-${dayjs().format("YYYY-MM-DD")}.pdf`;
        downloadFile(blob, fileName, "application/pdf");
        successSnackbar("PDF file downloaded successfully");
      } catch {
        errorSnackbar("Failed to download PDF file. Please try again.");
      } finally {
        closeMenu();
      }
    },
    [selectedAccountId, getDownloadParams, triggerTransactionDownload],
  );

  const downloadOptions = useMemo(
    () => createDownloadOptions(handleDownloadExcel, handleDownloadPDF),
    [handleDownloadExcel, handleDownloadPDF],
  );

  const onApplyFilters = useCallback(() => {
    setAppliedTransactionSearch(
      transactionSearchRef.current ?? transactionSearch,
    );
    setTransactionSearch(transactionSearchRef.current ?? transactionSearch);
    setAppliedFilters({
      status: filterMethods.getValues("status") as {
        _id?: string;
        label?: string;
      } | null,
      transferType: filterMethods.getValues("transferType") as {
        _id?: string;
        label?: string;
      } | null,
      dateFrom: filterMethods.getValues("dateFrom"),
      dateTo: filterMethods.getValues("dateTo"),
    });
    setIsFilterDrawerOpen(false);
    setCurrentPage(1);
  }, [transactionSearch, filterMethods]);

  const onResetFilters = useCallback(() => {
    filterMethods.reset();
    setAppliedTransactionSearch("");
    setAppliedFilters(null);
    setTransactionSearch("");
    transactionSearchRef.current = "";
    setFilterResetKey((k) => k + 1);
    setCurrentPage(1);
  }, [filterMethods]);

  const handleSearchApplyFromValue = useCallback((value: string) => {
    transactionSearchRef.current = value;
    setTransactionSearch(value);
    setAppliedTransactionSearch(value);
    setCurrentPage(1);
  }, []);

  useEffect(() => {
    if (onCancel !== undefined && !isInternalInteraction.current) {
      setShowForm(initialShowForm);

      if (initialShowForm && !formType) {
        setFormType("create");
      }

      if (!initialShowForm) {
        setFormType(null);
      }
    }
    isInternalInteraction.current = false;
  }, [initialShowForm, onCancel, formType]);

  const handleCreateAccountClick = () => {
    isInternalInteraction.current = true;
    setFormType("create");
    setShowForm(true);

    if (onShowForm) {
      onShowForm();
    }
  };

  const handleCloseAccountClick = () => {
    isInternalInteraction.current = true;
    setFormType("close");
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setFormType(null);
    createAccountMethods.reset();
    closeAccountMethods.reset();
    if (onCancel) {
      onCancel();
    }
  };

  const onCreateSubmit = async (data: any) => {
    const serviceProvider = data?.serviceProvider as ServiceProvider | null;
    const currency = data?.currency?.label as string | undefined;
    const ibanCountry = data?.ibanCountry as
      | { _id?: string; alpha2?: string; label?: string }
      | null
      | undefined;

    const companyId =
      searchParams.get("clientId") ??
      searchParams.get("companyId") ??
      undefined;

    if (!serviceProvider?.id || !currency || !companyId) {
      errorSnackbar(
        "Missing required data to create account (service provider, currency, or company ID).",
      );
      return;
    }

    const body: {
      currency: string;
      serviceProviderId: string;
      ibanCountry?: string;
      allowWithdrawal: boolean;
      allowDeposit: boolean;
    } = {
      currency,
      serviceProviderId: serviceProvider.id,
      allowWithdrawal: !!data?.allowWithdrawals,
      allowDeposit: !!data?.allowDeposits,
    };

    if (currency === "EUR" && ibanCountry) {
      body.ibanCountry =
        ibanCountry.alpha2 ?? ibanCountry._id ?? ibanCountry.label ?? "";
    }

    try {
      await createOpenPaydAccount({
        companyId,
        body,
      }).unwrap();

      setShowForm(false);
      setFormType(null);
      createAccountMethods.reset();

      if (onAccountCreated) {
        onAccountCreated();
      }

      successSnackbar("Account created successfully");
    } catch (error: any) {
      const message =
        error?.data?.message ||
        (Array.isArray(error?.data?.errors) && error.data.errors[0]) ||
        error?.error ||
        error?.message ||
        "Failed to create account";
      errorSnackbar(String(message));
    }
  };

  const onCloseSubmit = (data: any) => {
    void data;
  };

  return {
    showForm,
    formType,
    selectedAccount,
    selectedAccountId,
    selectedTab,
    isFilterDrawerOpen,
    currentPage,
    setShowForm,
    setFormType,
    setSelectedAccount,
    setSelectedAccountId,
    setSelectedTab,
    setIsFilterDrawerOpen,
    handleCreateAccountClick,
    handleCloseAccountClick,
    handleCancel,
    onCreateSubmit,
    onCloseSubmit,
    isCreating,
    setTransactionSearchWithRef,
    filterResetKey,
    onApplyFilters,
    onResetFilters,
    handleSearchApplyFromValue,
    transactionTableData,
    isTransactionsLoading,
    isTransactionsError,
    isTransactionsSuccess,
    isTransactionsFetching,
    downloadOptions,
    totalPages,
    handlePageChange,
  };
};
