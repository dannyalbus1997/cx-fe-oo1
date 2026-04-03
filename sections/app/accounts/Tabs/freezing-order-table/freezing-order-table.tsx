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
  FREEZING_ORDER_TABLE_COLUMNS,
} from "./freezing-order-table.data";
import useFreezingOrderTable from "./use-freezing-order-table";
import { AccountsDownloadDropdown, AccountsFilter } from "../../accounts-table-actions";

const FreezingOrderTable = () => {
  const {
    currentPage,
    totalPages,
    handlePageChange,
    freezingOrderAccountsData,
    isLoading,
    setSearch,
    handleApplyFilters,
    handleResetFilters,
    downloadParams,
  } = useFreezingOrderTable();  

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
          columns={FREEZING_ORDER_TABLE_COLUMNS}
          data={freezingOrderAccountsData}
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

export default FreezingOrderTable;
