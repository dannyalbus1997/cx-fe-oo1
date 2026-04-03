"use client";

import { useMemo, useState, useCallback } from "react";
import { useGetCryptoWalletRequestsQuery } from "@root/services/app/accounts-crypto-api/accounts-crypto-api";
import type {
  AllCryptoAccountsTableDataItem,
  CryptoStatusType,
  CryptoFilterValues,
  APICryptoStatusType,
} from "../crypto.interface";
import { formatDate } from "../crypto.data";

const LIMIT = 10;

// Convert API status to UI status format
const convertStatusToUI = (status?: string | null): CryptoStatusType => {
  const upperStatus = String(status ?? "").toUpperCase();
  if (upperStatus === "PENDING") return "Pending";
  if (upperStatus === "APPROVED") return "Approved";
  if (upperStatus === "REJECTED") return "Rejected";
  return "Pending";
};

// Convert UI status to API status format
const convertStatusToAPI = (
  status?: CryptoStatusType
): APICryptoStatusType | undefined => {
  if (!status) return undefined;
  if (status === "Pending") return "PENDING";
  if (status === "Approved") return "APPROVED";
  if (status === "Rejected") return "REJECTED";
  return undefined;
};

// Map currency code to network display (for crypto)
const getNetworkFromCurrency = (currencyCode?: string): string => {
  if (!currencyCode) return "-";
  // Map common crypto currency codes to network names
  // This is a simplified mapping - adjust based on your actual data
  const networkMap: Record<string, string> = {
    USDT: "ERC and TRC",
    USDC: "ERC and TRC",
    BTC: "Bitcoin",
    ETH: "Ethereum (ERC20)",
    TRX: "TRC20",
  };
  return networkMap[currencyCode] || currencyCode;
};

export function useCryptoAccountsTable(statusFilter?: CryptoStatusType) {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [appliedFilters, setAppliedFilters] = useState<CryptoFilterValues>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  const offset = (currentPage - 1) * LIMIT;

  // Build API params for `GET /crypto-wallet-requests`.
  // Backend supports `search` (see swagger screenshot), so we pass it through.
  const apiParams = useMemo(() => {
    const status = statusFilter
      ? convertStatusToAPI(statusFilter)
      : appliedFilters.status || undefined;

    return {
      limit: LIMIT,
      offset,
      currencyType: "CRYPTO" as const, // Always CRYPTO for Crypto tab
      ...(search.trim() && { search: search.trim() }),
      ...(status && { status }),
      ...(appliedFilters.network && { network: appliedFilters.network }),
      ...(appliedFilters.submittedOnFrom && { submittedOnFrom: appliedFilters.submittedOnFrom }),
      ...(appliedFilters.submittedOnTo && { submittedOnTo: appliedFilters.submittedOnTo }),
      ...(appliedFilters.approvalRejectionDateFrom && {
        approvedOrRejectedDateFrom: appliedFilters.approvalRejectionDateFrom,
      }),
      ...(appliedFilters.approvalRejectionDateTo && {
        approvedOrRejectedDateTo: appliedFilters.approvalRejectionDateTo,
      }),
    };
  }, [appliedFilters, statusFilter, offset, search]);

  const {
    data: apiResponse,
    isLoading,
    isError,
    isFetching,
    isSuccess,
  } = useGetCryptoWalletRequestsQuery(apiParams);

  // Transform API response to UI format
  const tableData = useMemo<AllCryptoAccountsTableDataItem[]>(() => {
    if (!apiResponse?.data?.records) return [];

    return apiResponse.data.records.map((record: any) => ({
      id: record.id,
      requestId: record.requestId,
      clientName: record.clientName,
      network: getNetworkFromCurrency(record.currencyCode) || record.currency?.name || "-",
      cryptoStatus: convertStatusToUI(record.status),
      submittedOn: formatDate(record.submittedOn),
      approvalRejectionDate: formatDate(record.approvalRejectionDate),
      notes: record.notes || undefined,
      rejectionReason: record.rejectionReason || undefined,
      // Additional API fields
      companyId: record.companyId,
      requestedBy: record.requestedBy,
      companyName: record.companyName,
      currencyCode: record.currencyCode,
      currencyType: record.currencyType,
      country: record.country,
    }));
  }, [apiResponse]);

  // Keep client-side search fallback in case backend ignores `search`
  const searchLower = search.trim().toLowerCase();
  const filteredTableData = useMemo<AllCryptoAccountsTableDataItem[]>(() => {
    if (!searchLower) return tableData;
    return tableData.filter((row) => {
      const requestId = String(row.requestId ?? "").toLowerCase();
      const clientName = String(row.clientName ?? "").toLowerCase();
      const companyName = String(row.companyName ?? "").toLowerCase();
      const network = String(row.network ?? "").toLowerCase();
      const cryptoStatus = String(row.cryptoStatus ?? "").toLowerCase();
      const submittedOn = String(row.submittedOn ?? "").toLowerCase();
      const approvalRejectionDate = String(row.approvalRejectionDate ?? "").toLowerCase();
      return (
        requestId.includes(searchLower) ||
        clientName.includes(searchLower) ||
        companyName.includes(searchLower) ||
        network.includes(searchLower) ||
        cryptoStatus.includes(searchLower) ||
        submittedOn.includes(searchLower) ||
        approvalRejectionDate.includes(searchLower)
      );
    });
  }, [tableData, searchLower]);

  const totalPages = apiResponse?.data?.meta?.pages || 1;
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleSearch = useCallback((val: string) => {
    setSearch(val);
    setCurrentPage(1);
  }, []);

  const handleApplyFilters = useCallback((filters: CryptoFilterValues) => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  }, []);

  const handleResetFilters = useCallback(() => {
    setAppliedFilters({});
    setCurrentPage(1);
  }, []);

  const handleViewRequest = useCallback((row: AllCryptoAccountsTableDataItem) => {
    setSelectedId(String(row.id));
    setIsRequestModalOpen(true);
  }, []);

  const handleCloseRequestModal = useCallback(() => {
    setIsRequestModalOpen(false);
    setSelectedId(null);
  }, []);

  const selectedRequestData = useMemo(() => {
    if (selectedId === null) return null;
    return tableData.find((r) => String(r.id) === selectedId) || null;
  }, [selectedId, tableData]);

  return {
    currentPage: safePage,
    totalPages,
    handlePageChange,
    handleSortByChange: () => {},
    handleRowClick: () => {},
    setSearch: handleSearch,
    handleApplyFilters,
    handleResetFilters,
    tableData: filteredTableData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    isRequestModalOpen,
    handleViewRequest,
    handleCloseRequestModal,
    selectedRequestData,
  };
}
