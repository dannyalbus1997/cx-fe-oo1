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
import { ALL_TABLE_COLUMNS, DOWNLOAD_OPTIONS } from "../all-table/all-table.data";
import useAllTable from "../all-table/use-all-table";

const CryptoTable = () => {
  const {
    currentPage,
    totalPages,
    handlePageChange,
    handleSearchChange,
    tableData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
  } = useAllTable();

  const [, setIsDrawerOpen] = useState(false);

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true);
  };

  // Mock crypto data - will be replaced with actual filter logic
  const cryptoData = tableData;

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
          columns={ALL_TABLE_COLUMNS}
          data={cryptoData}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
          isFetching={isFetching}
          isPagination={true}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          showSerialNo={false}
        />
      </Box>
    </Box>
  );
};

export default CryptoTable;

