"use client";

import { Box } from "@mui/material";
import {
  CommonSearch,
  CustomTable,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import { useMemo, useState, useCallback } from "react";
import { getColumns } from "../../crypto.data";
import { useCryptoAccountsTable } from "../../hooks/use-crypto-accounts-table";
import { CryptoAccountsFilter } from "../../crypto-accounts-table-actions";
import { RejectedCryptoAccountCreationRequestModal } from "../../account-creation-request-modal";

const RejectedCryptoAccountsTable = () => {
  const {
    currentPage,
    totalPages,
    handlePageChange,
    handleSortByChange,
    handleRowClick,
    setSearch,
    handleApplyFilters,
    handleResetFilters,
    tableData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    isRequestModalOpen,
    handleViewRequest,
    handleCloseRequestModal,
    selectedRequestData,
  } = useCryptoAccountsTable("Rejected");

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const handleOpenDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const handleCloseDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const columns = useMemo(
    () => getColumns(handleViewRequest),
    [handleViewRequest]
  );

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
          <FilterButton
            variant="commonWhite"
            startIcon={<FilterButtonIcon />}
            onClick={handleOpenDrawer}
          />
        </Box>
      </Box>

      <Box>
        <CustomTable
          columns={columns}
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
          showSerialNo={true}
          serialNoTitle="Sr"
        />
      </Box>

      <CryptoAccountsFilter
        open={isDrawerOpen}
        onClose={handleCloseDrawer}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />

      {selectedRequestData && (
        <RejectedCryptoAccountCreationRequestModal
          open={isRequestModalOpen}
          onClose={handleCloseRequestModal}
          data={selectedRequestData}
        />
      )}
    </Box>
  );
};

export default RejectedCryptoAccountsTable;
