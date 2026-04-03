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
  OFF_BOARDED_TABLE_COLUMNS,
} from "./off-boarded-table.data";
import useOffBoardedTable from "./use-off-boarded-table-table";
import { AccountsDownloadDropdown, AccountsFilter } from "../../accounts-table-actions";

const OffBoardedTable = () => { 
  const {
    offBoardedData,
    isLoading,
    handlePageChange,
    totalPages,
    currentPage,
    setSearch,
    handleApplyFilters,
    handleResetFilters,
    downloadParams,
  } = useOffBoardedTable();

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
          columns={OFF_BOARDED_TABLE_COLUMNS}
          data={offBoardedData}
          isLoading={isLoading}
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

export default OffBoardedTable;
