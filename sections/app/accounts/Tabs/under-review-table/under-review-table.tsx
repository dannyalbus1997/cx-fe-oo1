"use client";

import { Box } from "@mui/material";
import {
  CommonSearch,
  CustomTable,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import React, { useState } from "react";
import {
  UNDER_REVIEW_TABLE_COLUMNS, 
} from "./under-review-table.data";
import useWithComplianceTable from "./use-under-review-table";
import { AccountsDownloadDropdown, AccountsFilter } from "../../accounts-table-actions";

const UnderReviewTable = () => {
  const {
    currentPage,
    totalPages,
    handlePageChange,
    underReviewAccountsData,
    isLoading,
    setSearch,
    handleApplyFilters,
    handleResetFilters,
    downloadParams,
  } = useWithComplianceTable();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={1.5}
      >
        <Box>
          <CommonSearch
            label="Search..."
            startAdornment
            setSearchBy={setSearch}
          />
        </Box>
        <Box display="flex" alignItems="start" gap={1.4}>
          <AccountsDownloadDropdown downloadParams={downloadParams} />
          <FilterButton
            variant="commonWhite"
            startIcon={<FilterButtonIcon />}
            onClick={handleOpenDrawer}
          />
        </Box>
      </Box>

      <Box>
        <CustomTable
          columns={UNDER_REVIEW_TABLE_COLUMNS}
          data={underReviewAccountsData}
          isLoading={isLoading}
          isError={false}
          isSuccess={true}
          isFetching={false}
          isPagination={true}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          showSerialNo={true}
          serialNoTitle="Sr"
        />
      </Box>
      <AccountsFilter
        open={isDrawerOpen}
        onClose={handleCloseDrawer}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />
    </Box>
  );
};

export default UnderReviewTable;
