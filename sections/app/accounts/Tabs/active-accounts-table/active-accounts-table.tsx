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
  ACTIVE_ACCOUNTS_TABLE_COLUMNS,
} from "./active-accounts-table.data";
import useActiveAccountsTable from "./use-active-accounts-table";
import { AccountsDownloadDropdown, AccountsFilter } from "../../accounts-table-actions";

export default function ActiveAccountsTable() {
  const {
    currentPage,
    totalPages,
    handlePageChange,
    activeAccountsData,
    isLoading,
    setSearch,
    handleApplyFilters,
    handleResetFilters,
    downloadParams,
  } = useActiveAccountsTable();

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
          columns={ACTIVE_ACCOUNTS_TABLE_COLUMNS}
          data={activeAccountsData}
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

