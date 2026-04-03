"use client";

import { useGetAccountCompaniesQuery } from "@root/services/app/accounts-api/accounts-api";
import { useState } from "react";

interface FilterValues {
  complianceStatus?: string;
  country?: string;
  compliancePerson?: string;
  dateFrom?: string;
  dateTo?: string;
}

const useActiveAccountsTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState<string>("");
  const [appliedFilters, setAppliedFilters] = useState<FilterValues>({});
  // const [downloadParams, setDownloadParams] = useState<Record<string, any>>({});

  const limit = 10;
  const offset = (currentPage - 1) * limit;



  const commonParams = {
    ...(search && { search }),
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

  const downloadParams = {
    ...commonParams,
    filename: "active-accounts-list",
    companyAccountStatus: "Active",
    onlyAccounts: true,
  };

  const { data: activeCompaniesData, isLoading } = useGetAccountCompaniesQuery({
    limit,
    offset,
    companyAccountStatus: "Active",
    ...commonParams,
    onlyAccounts: true,
  });


  const activeAccountsData = activeCompaniesData?.data?.records;

  const totalPages = activeCompaniesData?.data?.meta?.pages;


  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };



  const handleApplyFilters = (filters: FilterValues) => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setAppliedFilters({});
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return {
    currentPage,
    totalPages,
    activeAccountsData,
    isLoading,
    handlePageChange,
    setSearch: handleSearchChange,
    handleApplyFilters,
    handleResetFilters,
    downloadParams, 
  };
};

export default useActiveAccountsTable;
