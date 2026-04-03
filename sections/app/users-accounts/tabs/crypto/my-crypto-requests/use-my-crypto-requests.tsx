import { useState, useCallback, useMemo } from "react";
// import { useGetMyRequestsQuery } from "@root/services/app/users-accounts/users-accounts.api";
import { PAGINATION } from "@root/utils";
import { useGetCryptoWalletRequestsQuery } from "@root/services/app/accounts-crypto-api/accounts-crypto-api";

export const useMyCryptoRequests = () => {
  const [params, setParams] = useState<{ search: string; limit: number; offset: number }>({
    search: "",
    limit: PAGINATION?.PAGE_LIMIT,
    offset: PAGINATION.CURRENT_PAGE,
  });

  const queryParams = useMemo(
    () => ({
      search: params.search ? params.search : undefined,
      limit: params.limit,
      offset: params.offset,
    }),
    [params.search, params.limit, params.offset]
  )

  const { data: myRequestsData, isLoading, isError, isSuccess } = useGetCryptoWalletRequestsQuery({
    params: queryParams,
  });

  const { myRequestsRecords, totalPages, currentPage } = useMemo(() => ({
    myRequestsRecords: myRequestsData?.data?.records ?? [],
    totalPages: myRequestsData?.data?.meta?.pages ?? 1,
    currentPage: myRequestsData?.data?.meta?.page ?? 1,
  }), [myRequestsData?.data?.records, myRequestsData?.data?.meta?.pages, myRequestsData?.data?.meta?.page]);

  const handlePageChange = useCallback((page: number) => {
    setParams((prev) => ({
      ...prev,
      offset: (page - 1) * prev.limit,
    }));
  }, []);

  const handleSearch = useCallback((value: string): void => {
    setParams((prev) => ({
      ...prev,
      search: value,
      offset: 0,
    }));
  }, []);

  return {
    isError,
    isLoading,
    isSuccess,
    totalPages,
    currentPage,
    handleSearch,
    handlePageChange,
    myRequestsRecords,
  };
};

