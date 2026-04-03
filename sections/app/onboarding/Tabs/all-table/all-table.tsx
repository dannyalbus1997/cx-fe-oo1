"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Box } from "@mui/material";
import {
  Button,
  CommonSearch,
  CustomTable,
  DropdownButton,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import { useState, useMemo, useCallback } from "react";
import AddCompanyOwner from "../../onboarding-table-actions/add-company-owner";
import OnboardingFilter from "../../onboarding-table-actions/onboarding-filter";
import {
  ALL_TABLE_COLUMNS,
} from "@root/sections/app/onboarding/Tabs/all-table/all-table.data";
import useAllTable from "@root/sections/app/onboarding/Tabs/all-table/use-all-table";
// import { useLazyDownloadCompaniesQuery } from "@root/services/onboarding-api";
import { downloadFile } from "@root/utils/helper/download-file";
import { EXPORT_FILE_TYPE, EXPORT_TYPE } from "@root/utils/constants/file";
import toast from "react-hot-toast";
import { useLazyDownloadCompaniesQuery, buildQueryParams } from "@root/services/app/onboarding-api";

const AllTable = () => {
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
  } = useAllTable();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [downloadCompanies] = useLazyDownloadCompaniesQuery();

  const handleDownload = useCallback(async (format: "excel" | "pdf" | "csv", closeMenu: () => void) => {
    try {
      closeMenu();
      
      // Convert date format from API format to YYYY-MM-DD if needed
      const dateFrom = appliedFilters.dateFrom 
        ? appliedFilters.dateFrom.split('T')[0] // Extract date part if it includes time
        : undefined;
      const dateTo = appliedFilters.dateTo 
        ? appliedFilters.dateTo.split('T')[0] // Extract date part if it includes time
        : undefined;

      // Build params object with all values - buildQueryParams will filter them
      const allParams = {
        format,
        filename: "companies-list",
        search: searchValue,
        // AllTable doesn't have applicationStatus (shows all)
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
      const fileName = `companies-list-${new Date().getTime()}.${fileExtension}`;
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

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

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
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          gap: { xs: 2, sm: 2 },
          mb: "16px",
        }}
      >
        <Box
          sx={{
            flex: 1,
            width: { xs: "100%", sm: "auto" },
            maxWidth: { xs: "100%", sm: "400px" },
          }}
        >
          <CommonSearch
            label="Search..."
            startAdornment
            setSearchBy={handleSearchChange}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
            gap: { xs: 1.5, sm: 1.4 },
            width: { xs: "100%", sm: "auto" },
          }}
        >
          <Box
            sx={{
              display: "inline-block",
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <DropdownButton
              dropdownOptions={downloadOptions}
              btnVariant="outlined"
              endIcon={<KeyboardArrowDownIcon />}
              dropdownName="Download"
              size="small"
            />
          </Box>
          <FilterButton
            variant="commonWhite"
            startIcon={<FilterButtonIcon />}
            onClick={handleOpenDrawer}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          />
          <Button
            variant="contained"
            color="primary"
            size="medium"
            onClick={handleOpenModal}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Add Company Owner
          </Button>
        </Box>
      </Box>

      <Box>
        <CustomTable
          columns={ALL_TABLE_COLUMNS}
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
      <AddCompanyOwner open={isModalOpen} onClose={handleCloseModal} />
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

export default AllTable;
