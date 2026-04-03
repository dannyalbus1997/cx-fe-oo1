"use client";

import { useMemo } from "react";
import { useGetMassPayoutListQuery } from "@root/services/app/mass-payout/mass-payout-api";
import { mapMassPayoutRecordToRow } from "./scheduled-payments-table-data";
import type { ScheduledPaymentDataItem } from "./scheduled-payments-table-interface";

interface UseScheduledPaymentsTableProps {
  filterType: "all" | "scheduled" | "instant";
  listParams: Record<string, unknown>;
  page: number;
  onPageChange: (page: number) => void;
  skipQuery?: boolean;
}

const useScheduledPaymentsTable = ({
  filterType,
  listParams,
  page,
  onPageChange,
  skipQuery = false,
}: UseScheduledPaymentsTableProps) => {
  const limit = typeof listParams.limit === "number" ? listParams.limit : 10;
  const offset =
    typeof page === "number" && typeof limit === "number"
      ? (page - 1) * limit
      : 0;

  const apiType =
    filterType === "all"
      ? "All"
      : filterType === "instant"
        ? "Instant"
        : "Scheduled";

  const params = useMemo(
    () => ({
      params: {
        limit,
        offset,
        search: listParams.search,
        status: listParams.status,
        type: apiType,
        currencyCode: listParams.currencyCode,
        sourceAccountId: listParams.sourceAccountId,
        transferMethodId: listParams.transferMethodId,
        startDate: listParams.startDate,
        endDate: listParams.endDate,
      },
    }),
    [
      limit,
      offset,
      listParams.search,
      listParams.status,
      listParams.currencyCode,
      listParams.sourceAccountId,
      listParams.transferMethodId,
      listParams.startDate,
      listParams.endDate,
      apiType,
    ],
  );

  const { data, isLoading, isError, isSuccess, isFetching } =
    useGetMassPayoutListQuery(params, {
      skip: skipQuery,
    });

  const rows = useMemo<ScheduledPaymentDataItem[]>(() => {
    const records = data?.data?.records ?? [];
    return records.map(mapMassPayoutRecordToRow);
  }, [data]);

  const total = data?.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  const handlePageChange = (newPage: number) => {
    onPageChange(newPage);
  };

  const handleSortByChange = () => {
    // Handle sort by change when API supports it
  };

  const handleRowClick = () => {
    // Handle row click
  };

  return {
    data: rows,
    currentPage: page,
    totalPages,
    total,
    handlePageChange,
    handleSortByChange,
    handleRowClick,
    isLoading,
    isError,
    isSuccess,
    isFetching,
  };
};

export default useScheduledPaymentsTable;
