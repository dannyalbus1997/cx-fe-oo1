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

const useFreezingOrderTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState<string>("");
  const [appliedFilters, setAppliedFilters] = useState<FilterValues>({});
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
  const limit = 10;
  const offset = (currentPage - 1) * limit;

  const downloadParams = {
    ...commonParams,
    filename: "freezing-order-accounts-list",
    companyAccountStatus: "Freezing Order",
    onlyAccounts: true,
  };

  const { data: freezingOrderCompaniesData, isLoading } = useGetAccountCompaniesQuery({
    limit,
    offset,
    companyAccountStatus: "Freezing Order",
    onlyAccounts: true,
    ...commonParams,  
  });

  const freezingOrderAccountsData = freezingOrderCompaniesData?.data?.records;

  const totalPages = freezingOrderCompaniesData?.data?.meta?.pages;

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
    handlePageChange,
    freezingOrderAccountsData,
    isLoading,
    setSearch: handleSearchChange,
    handleApplyFilters,
    handleResetFilters,
    downloadParams,
  };
};

export default useFreezingOrderTable;
