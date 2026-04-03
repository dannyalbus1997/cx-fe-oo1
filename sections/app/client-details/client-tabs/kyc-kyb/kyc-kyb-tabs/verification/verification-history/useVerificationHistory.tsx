"use client";
import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useGetCompanyByIdQuery } from "@root/services/app/accounts-api/accounts-api";
import { useGetSumsubVerificationHistoryQuery } from "@root/services/sumsub-api/sumsub-api";
import { PAGINATION } from "@shared/utils";

const useVerificationHistory = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const searchParams = useSearchParams();
  const clientId = searchParams.get("clientId");

  const {data : companySingleData} = useGetCompanyByIdQuery(clientId as string)

  const userId = companySingleData?.data?.primaryUser?.id

  const { data: verificationHistoryData, isLoading } =
    useGetSumsubVerificationHistoryQuery(userId);

  const allRecords = verificationHistoryData?.data?.records || [];
  const limit = PAGINATION.PAGE_LIMIT;
  const totalPages = Math.ceil(allRecords.length / limit) || 1;

  // Client-side pagination
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    return allRecords.slice(startIndex, endIndex);
  }, [allRecords, currentPage, limit]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    currentPage,
    totalPages,
    paginatedData,
    isLoading,
    handlePageChange,
  };
};

export default useVerificationHistory;

