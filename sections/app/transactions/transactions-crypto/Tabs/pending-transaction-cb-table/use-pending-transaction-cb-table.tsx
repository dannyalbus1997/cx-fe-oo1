import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import { PENDING_TRANSACTION_CB_DATA } from "./pending-transaction-cb-table.data";

const usePendingTransactionCBTable = () => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [appliedFilters, setAppliedFilters] = useState<any>({});

  // Mock data - will be replaced with API integration later
  const tableData = useMemo(() => {
    return PENDING_TRANSACTION_CB_DATA;
  }, []);

  const totalPages = 1; // Mock value
  const isLoading = false;
  const isError = false;
  const isFetching = false;
  const isSuccess = true;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
  const handleSortByChange = (_sortBy: string) => {
    // TODO: Implement sort functionality
  };

  const handleRowClick = (row: any) => {
    // Navigate to transaction detail page with transaction ID
    if (row?.transactionId) {
      router.push(paths.transactions.detail(row.transactionId));
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
  const handleSearchChange = (_query: string) => {
    // TODO: Implement search functionality
  };

  const handleApplyFilters = (filters: any) => {
    setAppliedFilters(filters);
  };

  const handleResetFilters = () => {
    setAppliedFilters({});
  };

  return {
    currentPage,
    totalPages,
    handlePageChange,
    handleSortByChange,
    handleRowClick,
    handleSearchChange,
    handleApplyFilters,
    handleResetFilters,
    tableData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    appliedFilters,
  };
};

export default usePendingTransactionCBTable;

