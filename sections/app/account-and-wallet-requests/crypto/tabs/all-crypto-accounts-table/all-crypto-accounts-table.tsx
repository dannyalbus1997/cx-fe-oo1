"use client";

import { Box } from "@mui/material";
import {
  CommonSearch,
  CustomTable,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import { useState, useMemo, useCallback } from "react";
import toast from "react-hot-toast";
// import { useRejectAccountRequestMutation } from "@root/services/app/account-and-wallet-requests-api/account-and-wallet-requests-api";
import { useUpdateCryptoWalletRequestStatusMutation } from "@root/services/app/accounts-crypto-api/accounts-crypto-api";
import { getColumns } from "../../crypto.data";
import { useCryptoAccountsTable } from "../../hooks/use-crypto-accounts-table";
import { CryptoAccountsFilter } from "../../crypto-accounts-table-actions";
import {
  PendingCryptoAccountCreationRequestModal,
  ApprovedCryptoAccountCreationRequestModal,
  RejectedCryptoAccountCreationRequestModal
} from "../../account-creation-request-modal";

const AllCryptoAccountsTable = () => {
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
  } = useCryptoAccountsTable();

  // const [rejectAccountRequest] = useRejectAccountRequestMutation();
  const [updateCryptoWalletRequestStatus] = useUpdateCryptoWalletRequestStatusMutation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const handleOpenDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const handleCloseDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const columns = useMemo(
    () => getColumns(handleViewRequest),
    [handleViewRequest]
  ); 

  const handleApprove = useCallback(async () => {
    if (!selectedRequestData?.id) return;
    try {
      await updateCryptoWalletRequestStatus({
        id: String(selectedRequestData.id),
        body: { status: "APPROVED" },
      }).unwrap();
      toast.success("Crypto wallet request approved successfully");
      handleCloseRequestModal();
    } catch (err: any) {
      const message =
        err?.data?.message ?? err?.message ?? "Failed to approve request";
      toast.error(message);
    }
  }, [
    selectedRequestData?.id,
    updateCryptoWalletRequestStatus,
    handleCloseRequestModal,
  ]);

  const handleReject = useCallback(
    async (reason: string) => {
      if (!selectedRequestData?.id) return;
      try {
        await updateCryptoWalletRequestStatus({
          id: String(selectedRequestData.id),
          // rejectionReason: reason || "No reason provided",
          body: {
            status: "REJECTED",
            rejectionReason: reason || "No reason provided",
          },
        }).unwrap();
        toast.success("Account request rejected successfully");
        handleCloseRequestModal();
      } catch (err: any) {
        const message = err?.data?.message || err?.message || "Failed to reject request";
        toast.error(message);
      }
    },
    [selectedRequestData?.id, updateCryptoWalletRequestStatus, handleCloseRequestModal]
  );

  const renderModal = () => {
    if (!selectedRequestData || !isRequestModalOpen) return null;

    switch (selectedRequestData.cryptoStatus) {
      case "Pending":
        return (
          <PendingCryptoAccountCreationRequestModal
            open={isRequestModalOpen}
            onClose={handleCloseRequestModal}
            data={selectedRequestData}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        );
      case "Approved":
        return (
          <ApprovedCryptoAccountCreationRequestModal
            open={isRequestModalOpen}
            onClose={handleCloseRequestModal}
            data={selectedRequestData}
          />
        );
      case "Rejected":
        return (
          <RejectedCryptoAccountCreationRequestModal
            open={isRequestModalOpen}
            onClose={handleCloseRequestModal}
            data={selectedRequestData}
          />
        );
      default:
        return null;
    }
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
          <CommonSearch
            label="Search..."
            startAdornment
            setSearchBy={setSearch}
          />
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

      {renderModal()}
    </Box>
  );
};

export default AllCryptoAccountsTable;
