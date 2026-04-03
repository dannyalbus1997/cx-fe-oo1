"use client";

import { Box } from "@mui/material";
import {
  CommonSearch,
  CustomTable,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import { useState } from "react";
import { AccountsDownloadDropdown, AccountsFilter, AddCompanyOwner } from "../../accounts-table-actions";
import { ALL_TABLE_COLUMNS } from "./all-accounts-table.data";
import useAllTable from "./use-all-accounts-table";

const AllAccountsTable = () => {  
  const {
    currentPage,
    totalPages,
    handlePageChange,
    allAccountsData,
    isLoading,
    setSearch,
    handleApplyFilters,
    handleResetFilters,
    downloadParams,
  } = useAllTable();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // const handleOpenModal = () => {
  //   setIsModalOpen(true);
  // };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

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
        flexDirection={{ xs: "column", sm: "row" }}
        gap={1.5}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent={{ xs: "flex-start", sm: "space-between" }}
        mb={{ xs: 1.5, sm: 1 }}
      >
        <Box width={{ xs: "100%", sm: "auto" }}>
          <CommonSearch label="Search..." startAdornment setSearchBy={setSearch} />
        </Box>
        
        <Box display="flex" alignItems="start" gap={1.4} width={{ xs: "100%", sm: "auto" }}>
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
          columns={ALL_TABLE_COLUMNS}
          data={allAccountsData}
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
      <AddCompanyOwner open={isModalOpen} onClose={handleCloseModal} />
      <AccountsFilter 
        open={isDrawerOpen} 
        onClose={handleCloseDrawer} 
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />
    </Box>
  );
};

export default AllAccountsTable;
