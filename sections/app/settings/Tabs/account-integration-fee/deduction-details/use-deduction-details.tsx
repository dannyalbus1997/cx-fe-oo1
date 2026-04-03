"use client";
import { useGetAccountIntegrationFeeDeductionDetailsQuery } from "@root/services/app/settings/account-integration-fee/account-integration-fee-api";
import { PAGINATION } from "@root/utils/constants";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

function useDeductionDetails() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

const searchParams = useSearchParams();
const feePlanId = searchParams.get("feePlanId");

  const limit = PAGINATION?.PAGE_LIMIT ?? 10;
  const offset = (currentPage - 1) * limit;
 

  const onPageChange = (page: number) => setCurrentPage(page);

  const { data: deductionDetails, isLoading: isLoadingDeductionDetails } =
    useGetAccountIntegrationFeeDeductionDetailsQuery({
      id: feePlanId as string ?? "",
      params: { search: searchQuery, limit: limit, offset: offset },
    });

const totalPages = deductionDetails?.data?.meta?.pages ?? 1;

  return {
    searchQuery,
    setSearchQuery,
    deductionDetails,
    isLoadingDeductionDetails,
    onPageChange,
    totalPages,
    currentPage,
    pageSize: limit,
  };
}

export default useDeductionDetails;
