"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Box } from "@mui/material";
import {
  CommonSearch,
  CustomTable,
  DropdownButton,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import { useState } from "react";
import { PENDING_TRANSACTION_CB_COLUMNS, DOWNLOAD_OPTIONS } from "./pending-transaction-cb-table.data";
import usePendingTransactionCBTable from "./use-pending-transaction-cb-table";

const PendingTransactionCBTable = () => {
  const {
    currentPage,
    totalPages,
    handlePageChange,
    handleSortByChange,
    handleRowClick,
    handleSearchChange,
    tableData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
  } = usePendingTransactionCBTable();

  const [, setIsDrawerOpen] = useState(false);

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true);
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
            dropdownOptions={DOWNLOAD_OPTIONS}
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
          columns={PENDING_TRANSACTION_CB_COLUMNS}
          data={tableData}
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
          showSerialNo={false}
        />
      </Box>
    </Box>
  );
};

export default PendingTransactionCBTable;

