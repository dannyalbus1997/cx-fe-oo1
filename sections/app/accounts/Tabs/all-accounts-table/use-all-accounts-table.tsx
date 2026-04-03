"use client";

import { useGetAccountCompaniesQuery } from "@root/services/app/accounts-api/accounts-api";  
import { useState } from "react";

interface FilterValues {
  applicationStatus?: string;
  complianceStatus?: string;
  country?: string;
  compliancePerson?: string;
  dateFrom?: string;
  dateTo?: string;
}

export const useAllAccountsTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState<string>("");
  const [appliedFilters, setAppliedFilters] = useState<FilterValues>({});
  const limit = 10;
  const offset = (currentPage - 1) * limit;

  const commonParams = {
    ...(search && { search }),
    ...(appliedFilters.applicationStatus && {
      applicationStatus: appliedFilters.applicationStatus,
    }),
    ...(appliedFilters.complianceStatus && {
      complianceStatus: appliedFilters.complianceStatus,
    }),
    ...(appliedFilters.country && { country: appliedFilters.country }),
    ...(appliedFilters.compliancePerson && {
      compliancePerson: appliedFilters.compliancePerson,
    }),
    ...(appliedFilters.dateFrom && { dateFrom: appliedFilters.dateFrom }),
    ...(appliedFilters.dateTo && { dateTo: appliedFilters.dateTo }),
  };

  const { data: companiesData, isLoading } = useGetAccountCompaniesQuery({
    limit,
    offset,
    ...commonParams,
    onlyAccounts: true,
  });

  const allAccountsData = companiesData?.data?.records;

  const totalPages = companiesData?.data?.meta?.pages;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };


  const handleApplyFilters = (filters: FilterValues) => {
    setAppliedFilters(filters);
    setCurrentPage(1); // Reset to first page when filters are applied
  };

  const handleResetFilters = () => {
    setAppliedFilters({});
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1); // Reset to first page when search changes
  };

  return {
    currentPage,
    totalPages,
    handlePageChange,
    allAccountsData,
    isLoading,
    setSearch: handleSearchChange,
    handleApplyFilters,
    handleResetFilters,
    downloadParams: commonParams,
  };
};

export default useAllAccountsTable;
