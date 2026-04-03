import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  useLazyGetTransactionDownloadQuery,
  useGetTransactionsQuery,
} from "@root/services/app/transactions/transaction-api";
import { PAGINATION } from "@root/utils/constants";
import { downloadFile } from "@root/utils/helper/download-file";
import { EXPORT_FILE_TYPE, EXPORT_TYPE } from "@root/utils/constants/file";
import toast from "react-hot-toast";
import type { DropdownOptionI } from "@root/components/dropdown-button/dropdown-button.interface";

interface UseAllTableParams {
  status?: string;
}

const CURRENCY_OPTIONS = [
  { _id: "EUR", label: "EUR" },
  { _id: "GBP", label: "GBP" },
];

const WALLET_NETWORK_OPTIONS = [
  { _id: "ethereum", label: "ERC20" },
  { _id: "polygon", label: "TRC20" },
];

const useAllTable = (params?: UseAllTableParams) => {
  const status = params?.status;
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [appliedFilters, setAppliedFilters] = useState<
    Record<string, string | undefined>
  >({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const limit = PAGINATION?.PAGE_LIMIT ?? 10;
  const offset = (currentPage - 1) * limit;

  const {
    data: transactionDataResponse,
    isLoading,
    isError,
    isFetching,
    isSuccess,
  } = useGetTransactionsQuery({
    limit,
    offset,
    search: searchQuery,
    ...(status != null && status !== "" && { status }),
    ...appliedFilters,
  });

  const tableData = transactionDataResponse?.data?.records ?? [];
  const totalPages = transactionDataResponse?.data?.meta?.pages ?? 1;

  const methods = useForm({
    defaultValues: {
      walletNetwork: null,
      currencyCode: null,
      createdDate: null,
      completedDate: null,
    },
  });

  const { handleSubmit, reset: resetForm } = methods;

  const [triggerDownload] = useLazyGetTransactionDownloadQuery();

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearchChange = (_query: string) => {
    setSearchQuery(_query);
    setCurrentPage(1);
  };

  const handleApplyFilters = (filters: Record<string, string | undefined>) => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  };

  const handleOpenDrawer = () => setIsDrawerOpen(true);
  const handleCloseDrawer = () => setIsDrawerOpen(false);

  const onApplyFilters = (data: Record<string, unknown>) => {
    const walletNetwork = data.walletNetwork as { _id?: string } | null;
    const currencyCode = data.currencyCode as { _id?: string } | null;
    const createdDate = data.createdDate as Date | null;
    const completedDate = data.completedDate as Date | null;
    const filters: Record<string, string | undefined> = {};
    if (walletNetwork?._id) filters.walletNetwork = walletNetwork._id;
    if (currencyCode?._id) filters.currencyCode = currencyCode._id;
    if (createdDate)
      filters.createdDate =
        createdDate instanceof Date
          ? createdDate.toISOString().split("T")[0]
          : String(createdDate);
    if (completedDate)
      filters.completedDate =
        completedDate instanceof Date
          ? completedDate.toISOString().split("T")[0]
          : String(completedDate);
    handleApplyFilters(filters);
    handleCloseDrawer();
  };

  const handleResetFilters = () => {
    resetForm({
      walletNetwork: null,
      currencyCode: null,
      createdDate: null,
      completedDate: null,
    });
    setAppliedFilters({});
    setCurrentPage(1);
  };

  const handleDownload = async (format: "excel" | "pdf") => {
    try {
      const params = {
        limit,
        offset,
        search: searchQuery,
        format,
        ...appliedFilters,
        ...(status != null && status !== "" && { status }),
      };
      const blob = (await triggerDownload(params).unwrap()) as Blob;
      const fileExtension = format === "excel" ? "xlsx" : "pdf";
      const fileName = `transactions-${new Date().getTime()}.${fileExtension}`;
      const mimeType =
        format === "excel"
          ? EXPORT_FILE_TYPE[EXPORT_TYPE.XLS]
          : EXPORT_FILE_TYPE[EXPORT_TYPE.PDF];
      downloadFile(blob, fileName, mimeType);
      toast.success("File downloaded successfully");
    } catch (error: any) {
      toast.error(
        error?.data?.message ?? "Failed to download file. Please try again.",
      );
    }
  };

  const downloadOptions: DropdownOptionI[] = [
    {
      id: "excel",
      title: "Download Excel",
      handleClick: (closeMenu) => {
        handleDownload("excel");
        closeMenu();
      },
    },
    {
      id: "pdf",
      title: "Download PDF",
      handleClick: (closeMenu) => {
        handleDownload("pdf");
        closeMenu();
      },
    },
  ];

  return {
    currentPage,
    totalPages,
    handlePageChange,
    handleSearchChange,
    tableData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    isDrawerOpen,
    handleOpenDrawer,
    handleCloseDrawer,
    methods,
    handleSubmit,
    onApplyFilters,
    handleResetFilters,
    walletNetworkOptions: WALLET_NETWORK_OPTIONS,
    currencyOptions: CURRENCY_OPTIONS,
    downloadOptions,
  };
};

export default useAllTable;
