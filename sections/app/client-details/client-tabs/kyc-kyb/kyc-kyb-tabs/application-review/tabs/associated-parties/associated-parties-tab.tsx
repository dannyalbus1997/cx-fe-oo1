"use client";

import React from "react";
import { Box, Button } from "@mui/material";
import { CommonSearch, CustomTable, CustomModal, WarningIcon } from "@root/components";
import { useAssociatedPartiesTable } from "./use-associated-parties";
import { AddAssociatedPartyModal, useAddAssociatedPartyModal } from "./add-associated-party-modal";

const AssociatedPartiesTab: React.FC<{ applicantId: string; sumsubStatus?: any }> = ({ applicantId, sumsubStatus }) => {
  // Modal – sirf modal ki cheezein
  const {
    isModalOpen,
    currentStep,
    methods: addPartyMethods,
    handleOpenModal,
    handleCloseModal,
    handleNext,
    handlePrevious,
    handleSubmit: handleAddPartySubmit,
    isSubmitting,
  } = useAddAssociatedPartyModal(applicantId);

  // Table – sirf table ki cheezein (data, columns, search, loading)
  const {
    searchValue,
    onSearchChange,
    columns,
    associatedPartiesData,
    isLoading,
    isError,
    isSuccess,
    isFetching,
    totalPages,
    currentPage,
    onPageChange,
    isDeleteModalOpen,
    handleCloseDeleteModal,
    handleConfirmDelete,
    isDeletingParty,
  } = useAssociatedPartiesTable(applicantId);

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box sx={{ minWidth: "200px", maxWidth: "400px" }}>
          <CommonSearch
            label="Search..."
            placeholder="Search..."
            startAdornment
            endAdornment={false}
            width="100%"
            minWidth={300}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </Box>
       
        <Button
          variant="contained"
          onClick={handleOpenModal}
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            fontWeight: "400",
            fontSize: "14px",
          }}
          size="small"
          disabled={ sumsubStatus?.toLowerCase() === "approved" && true }
        >
          Add
        </Button>
      </Box>

      <CustomTable
        columns={columns}
        data={associatedPartiesData?.data ?? []}
        isLoading={isLoading}
        isError={isError}
        isSuccess={isSuccess}
        isFetching={isFetching}
        showSerialNo={true}
        serialNoTitle="Sr."
        isPagination={true}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={onPageChange}
      />

      <AddAssociatedPartyModal
        open={isModalOpen}
        onClose={handleCloseModal}
        currentStep={currentStep}
        methods={addPartyMethods}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onSubmit={handleAddPartySubmit}
        isSubmitting={isSubmitting}
      />

      <CustomModal
        open={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        title="Delete Associated Party"
        message="Are you sure you want to delete this associated party?"
        acceptText="Delete"
        rejectText="Cancel"
        headerIcon={ <WarningIcon iconColor="red" width="20px" height="20px" />}
        onAccept={handleConfirmDelete}
        onReject={handleCloseDeleteModal}
        acceptButtonProps={{
          color: "error",
        }}
        isLoading={isDeletingParty}
        maxWidth="sm"
      />
    </Box>
  );
};

export default AssociatedPartiesTab;
