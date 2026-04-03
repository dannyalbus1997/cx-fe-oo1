"use client";

import { Box } from "@mui/material";
import {
  CommonSearch,
  CustomTable,
  DropdownButton,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import { useState, useMemo, useCallback } from "react";
import {
  WITH_PARTNER_BANK_TABLE_COLUMNS,
} from "@root/sections/app/onboarding/Tabs/with-partner-bank-table/with-partner-bank-table.data";
import useWithPartnerBankTable from "@root/sections/app/onboarding/Tabs/with-partner-bank-table/use-with-partner-bank-table";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import OnboardingFilter from "../../onboarding-table-actions/onboarding-filter";
import { useLazyDownloadCompaniesQuery, buildQueryParams } from "@root/services/app/onboarding-api";
import { downloadFile } from "@root/utils/helper/download-file";
import { EXPORT_FILE_TYPE, EXPORT_TYPE } from "@root/utils/constants/file";
import toast from "react-hot-toast";

const WithPartnerBankTable = () => {
  const {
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
  } = useWithPartnerBankTable();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [downloadCompanies] = useLazyDownloadCompaniesQuery();

  const handleDownload = useCallback(async (format: "excel" | "pdf" | "csv", closeMenu: () => void) => {
    try {
      closeMenu();
      
      const dateFrom = appliedFilters.dateFrom 
        ? appliedFilters.dateFrom.split('T')[0]
        : undefined;
      const dateTo = appliedFilters.dateTo 
        ? appliedFilters.dateTo.split('T')[0]
        : undefined;

      // Build params object with all values - buildQueryParams will filter them
      const allParams = {
        format,
        filename: "with-partner-bank-list",
        applicationStatus: "With Partner Bank",
        search: searchValue,
        complianceStatus: appliedFilters.complianceStatus,
        partnerBank: appliedFilters.partnerBank,
        country: appliedFilters.country,
        compliancePerson: appliedFilters.compliancePerson,
        dateFrom,
        dateTo,
      };

      // Use buildQueryParams to filter out undefined, null, and empty values
      const queryParams = buildQueryParams(allParams);
      const params: Record<string, any> = {};
      queryParams.forEach((value, key) => {
        params[key] = value;
      });

      const blob = await downloadCompanies(params).unwrap();
      
      const fileExtension = format === "excel" ? "xlsx" : format === "csv" ? "csv" : "pdf";
      const fileName = `with-partner-bank-list-${new Date().getTime()}.${fileExtension}`;
      const mimeType = format === "excel" 
        ? EXPORT_FILE_TYPE[EXPORT_TYPE.XLS]
        : format === "csv"
        ? EXPORT_FILE_TYPE[EXPORT_TYPE.CSV]
        : EXPORT_FILE_TYPE[EXPORT_TYPE.PDF];

      downloadFile(blob, fileName, mimeType);
      toast.success("File downloaded successfully");
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong");
    }
  }, [appliedFilters, searchValue, downloadCompanies]);

  const downloadOptions = useMemo(() => [
    {
      id: "excel",
      title: "Download Excel",
      handleClick: (closeMenu: () => void) => {
        handleDownload("excel", closeMenu);
      },
    },
    {
      id: "pdf",
      title: "Download PDF",
      handleClick: (closeMenu: () => void) => {
        handleDownload("pdf", closeMenu);
      },
    },
    {
      id: "csv",
      title: "Download CSV",
      handleClick: (closeMenu: () => void) => {
        handleDownload("csv", closeMenu);
      },
    },
  ], [handleDownload]);

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleFilterApply = (filters: any) => {
    handleApplyFilters(filters);
    handleCloseDrawer();
  };

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb="16px"
      >
        <Box>
          <CommonSearch
            label="Search..."
            startAdornment
            setSearchBy={handleSearchChange}
          />
        </Box>
        <Box display="flex" alignItems="start" gap={1.4}>
          <DropdownButton
            dropdownOptions={downloadOptions}
            btnVariant="outlined"
            endIcon={<KeyboardArrowDownIcon />}
            dropdownName="Download"
            size="small"
          />
          <FilterButton
            variant="commonWhite"
            startIcon={<FilterButtonIcon />}
            onClick={handleOpenDrawer}
          />
        </Box>
      </Box>

      <Box>
        <CustomTable
          columns={WITH_PARTNER_BANK_TABLE_COLUMNS}
          data={data?.records || []}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
          isFetching={isFetching}
          isPagination={true}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          onSortByChange={handleSortByChange}
          onRowClick={handleRowClick}
          showSerialNo={true}
          serialNoTitle="Sr"
        />
      </Box>
      <OnboardingFilter
        open={isDrawerOpen}
        onClose={handleCloseDrawer}
        onApply={handleFilterApply}
        onReset={handleResetFilters}
        appliedFilters={appliedFilters}
      />
    </Box>
  );
};

export default WithPartnerBankTable;
