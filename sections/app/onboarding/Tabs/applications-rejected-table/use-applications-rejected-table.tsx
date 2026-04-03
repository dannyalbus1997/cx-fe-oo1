"use client";

import { useState } from "react";
import { useGetCompaniesOnboardingQuery } from "@root/services/app/onboarding-api";

interface FilterValues {
  applicationStatus?: string;
  complianceStatus?: string;
  partnerBank?: string;
  country?: string;
  compliancePerson?: string;
  dateFrom?: string;
  dateTo?: string;
}

const useApplicationsRejectedTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [appliedFilters, setAppliedFilters] = useState<FilterValues>({});
  const limit = 10;

  const offset = (currentPage - 1) * limit;

  const { data, isLoading, isError, isFetching, isSuccess } =
  useGetCompaniesOnboardingQuery({
      limit,
      offset,
      search: searchValue || undefined,
      applicationStatus: "Application Rejected",
      complianceStatus: appliedFilters.complianceStatus,
      partnerBank: appliedFilters.partnerBank,
      country: appliedFilters.country,
      compliancePerson: appliedFilters.compliancePerson,
      dateFrom: appliedFilters.dateFrom,
      dateTo: appliedFilters.dateTo,
    });

  const totalPages = data?.meta?.pages || 1;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSortByChange = () => { };

  const handleRowClick = () => {};

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const handleApplyFilters = (filters: FilterValues) => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setAppliedFilters({});
    setCurrentPage(1);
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
    data,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    appliedFilters,
    searchValue,
  };
};

export default useApplicationsRejectedTable;
