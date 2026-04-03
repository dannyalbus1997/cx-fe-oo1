"use client";

import { Box } from "@mui/material";
import {
  CommonSearch,
  CustomTable,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import { useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  useApproveAccountRequestMutation,
  useRejectAccountRequestMutation,
} from "@root/services/app/account-and-wallet-requests-api/account-and-wallet-requests-api";
import { getColumns } from "../../fiat.data";
import { useFiatAccountsTable } from "../../hooks/use-fiat-accounts-table";
import { FiatAccountsFilter } from "../../fiat-accounts-table-actions";
import {
  PendingAccountCreationRequestModal,
  ApprovedAccountCreationRequestModal,
  RejectedAccountCreationRequestModal
} from "../../account-creation-request-modal";

const AllFiatAccountsTable = () => {
  const router = useRouter();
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
  } = useFiatAccountsTable();

  const [approveAccountRequest, { isLoading: isApproving }] = useApproveAccountRequestMutation();
  const [rejectAccountRequest] = useRejectAccountRequestMutation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleOpenDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const handleCloseDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const columns = useMemo(
    () => getColumns(handleViewRequest),
    [handleViewRequest]
  );

  const handleApprove = useCallback(
    async () => {
      if (!selectedRequestData?.id) return;
      try {
        await approveAccountRequest(String(selectedRequestData.id)).unwrap();
        toast.success("Account request approved successfully");
        handleCloseRequestModal();
        const clientId = selectedRequestData?.clientId ?? selectedRequestData?.companyId;
        if (clientId) {
          router.push(
            `/client-details?clientId=${encodeURIComponent(clientId)}&source=accounts&tab=2`
            // `/client-details?clientId=${encodeURIComponent(clientId)}&source=accounts&tab=2&setShowForm=true`
          );
        }
      } catch (err: any) {
        const message = err?.data?.message ?? err?.message ?? "Failed to approve request";
        toast.error(message);
      }
    },
    [
      selectedRequestData?.id,
      selectedRequestData?.clientId,
      selectedRequestData?.companyId,
      approveAccountRequest,
      handleCloseRequestModal,
      router,
    ]
  );

  const handleReject = useCallback(
    async (reason: string) => {
      if (!selectedRequestData?.id) return;
      try {
        await rejectAccountRequest({
          id: String(selectedRequestData.id),
          rejectionReason: reason || "No reason provided",
        }).unwrap();
        toast.success("Account request rejected successfully");
        handleCloseRequestModal();
      } catch (err: any) {
        const message = err?.data?.message || err?.message || "Failed to reject request";
        toast.error(message);
      }
    },
    [selectedRequestData?.id, rejectAccountRequest, handleCloseRequestModal]
  );

  const renderModal = () => {
    if (!selectedRequestData || !isRequestModalOpen) return null;

    switch (selectedRequestData.accountStatus) {
      case "Pending":
        return (
          <PendingAccountCreationRequestModal
            open={isRequestModalOpen}
            onClose={handleCloseRequestModal}
            data={selectedRequestData}
            onApprove={handleApprove}
            onReject={handleReject}
            isApproving={isApproving}
          />
        );
      case "Approved":
        return (
          <ApprovedAccountCreationRequestModal
            open={isRequestModalOpen}
            onClose={handleCloseRequestModal}
            data={selectedRequestData}
          />
        );
      case "Rejected":
        return (
          <RejectedAccountCreationRequestModal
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

      <FiatAccountsFilter
        open={isDrawerOpen}
        onClose={handleCloseDrawer}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />

      {renderModal()}
    </Box>
  );
};

export default AllFiatAccountsTable;
