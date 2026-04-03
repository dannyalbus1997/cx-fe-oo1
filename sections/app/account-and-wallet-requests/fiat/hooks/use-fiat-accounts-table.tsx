"use client";

import { useMemo, useState, useCallback } from "react";
import { useGetAccountRequestsQuery } from "@root/services/app/account-and-wallet-requests-api/account-and-wallet-requests-api";
import type {
  AllFiatAccountsTableDataItem,
  FilterValues,
  AccountStatusType,
  APIAccountStatusType,
} from "../fiat.interface";
import { formatDate } from "../fiat.data";

const LIMIT = 10;

// Convert API status to UI status format
const convertStatusToUI = (status: string): AccountStatusType => {
  const upperStatus = status.toUpperCase();
  if (upperStatus === "PENDING") return "Pending";
  if (upperStatus === "APPROVED") return "Approved";
  if (upperStatus === "REJECTED") return "Rejected";
  return "Pending";
};

// Convert UI status to API status format
const convertStatusToAPI = (status?: AccountStatusType): APIAccountStatusType | undefined => {
  if (!status) return undefined;
  if (status === "Pending") return "PENDING";
  if (status === "Approved") return "APPROVED";
  if (status === "Rejected") return "REJECTED";
  return undefined;
};

export function useFiatAccountsTable(statusFilter?: AccountStatusType) {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [appliedFilters, setAppliedFilters] = useState<FilterValues>({});
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  const offset = (currentPage - 1) * LIMIT;

  // Build API params — do NOT send search to API; backend only filters by currency.
  // Search is applied client-side across all columns (see filteredTableData below).
  const apiParams = useMemo(() => {
    const status = statusFilter
      ? convertStatusToAPI(statusFilter)
      : appliedFilters.status || undefined;

    return {
      limit: LIMIT,
      offset,
      currencyType: "FX" as const, // Always FX for Fiat tab
      ...(status && { status }),
      ...(appliedFilters.currencyCode && { currencyCode: appliedFilters.currencyCode }),
      ...(appliedFilters.submittedOnFrom && { submittedOnFrom: appliedFilters.submittedOnFrom }),
      ...(appliedFilters.submittedOnTo && { submittedOnTo: appliedFilters.submittedOnTo }),
      ...(appliedFilters.approvalRejectionDateFrom && {
        approvalRejectionDateFrom: appliedFilters.approvalRejectionDateFrom,
      }),
      ...(appliedFilters.approvalRejectionDateTo && {
        approvalRejectionDateTo: appliedFilters.approvalRejectionDateTo,
      }),
    };
  }, [appliedFilters, statusFilter, offset]);

  const {
    data: apiResponse,
    isLoading,
    isError,
    isFetching,
    isSuccess,
  } = useGetAccountRequestsQuery(apiParams);

  // Transform API response to UI format
  const tableData = useMemo<AllFiatAccountsTableDataItem[]>(() => {
    if (!apiResponse?.data?.records) return [];

    return apiResponse.data.records.map((record) => ({
      id: record.id,
      requestId: record.requestId,
      clientName: record.clientName,
      currency: record.currencyCode || record.currency?.code || "-",
      accountStatus: convertStatusToUI(record.status),
      submittedOn: formatDate(record.submittedOn),
      approvalRejectionDate: formatDate(record.approvalRejectionDate),
      notes: record.notes || undefined,
      rejectionReason: record.rejectionReason || undefined,
      // Additional API fields
      clientId: record.clientId ?? record.companyId,
      companyId: record.companyId,
      requestedBy: record.requestedBy,
      companyName: record.companyName,
      currencyCode: record.currencyCode,
      currencyType: record.currencyType,
      country: record.country,
    }));
  }, [apiResponse]);

  // Search across all columns (client-side only; API is not given search so we get full page data)
  const searchLower = search.trim().toLowerCase();
  const filteredTableData = useMemo<AllFiatAccountsTableDataItem[]>(() => {
    if (!searchLower) return tableData;
    return tableData.filter((row) => {
      const requestId = String(row.requestId ?? "").toLowerCase();
      const clientName = String(row.clientName ?? "").toLowerCase();
      const companyName = String(row.companyName ?? "").toLowerCase();
      const currency = String(row.currency ?? "").toLowerCase();
      const accountStatus = String(row.accountStatus ?? "").toLowerCase();
      const submittedOn = String(row.submittedOn ?? "").toLowerCase();
      const approvalRejectionDate = String(row.approvalRejectionDate ?? "").toLowerCase();
      return (
        requestId.includes(searchLower) ||
        clientName.includes(searchLower) ||
        companyName.includes(searchLower) ||
        currency.includes(searchLower) ||
        accountStatus.includes(searchLower) ||
        submittedOn.includes(searchLower) ||
        approvalRejectionDate.includes(searchLower)
      );
    });
  }, [tableData, searchLower]);

  const totalPages = apiResponse?.data?.meta?.pages || 1;
  const currentPageSafe = Math.min(Math.max(1, currentPage), totalPages);

  const handlePageChange = useCallback(
    (page: number) => {
      setCurrentPage(page);
    },
    []
  );

  const handleApplyFilters = useCallback((filters: FilterValues) => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  }, []);

  const handleResetFilters = useCallback(() => {
    setAppliedFilters({});
    setCurrentPage(1);
  }, []);

  const handleSearch = useCallback((value: string) => {
    setSearch(value);
    setCurrentPage(1);
  }, []);

  const handleViewRequest = useCallback((row: AllFiatAccountsTableDataItem) => {
    setSelectedRequestId(String(row.id));
    setIsRequestModalOpen(true);
  }, []);

  const handleCloseRequestModal = useCallback(() => {
    setIsRequestModalOpen(false);
    setSelectedRequestId(null);
  }, []);

  const selectedRequestData = useMemo(() => {
    if (!selectedRequestId) return null;
    return tableData.find((item) => String(item.id) === selectedRequestId) || null;
  }, [selectedRequestId, tableData]);

  return {
    currentPage: currentPageSafe,
    totalPages,
    handlePageChange,
    handleSortByChange: () => {}, // Placeholder for sort
    handleRowClick: () => {}, // Placeholder for row click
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
