"use client";
import { Box, Grid2, Typography, CircularProgress } from "@mui/material";
import {
  Alerts,
  Button,
  CommonSearch,
  FilterButtonIcon,
  ApiErrorState,
} from "@root/components";
import React from "react";
import useCryptoBeneficiary from "./use-crypto-beneficiary";
import { CryptoBeneficiaryCard } from "./crypto-beneficiary-card/crypto-beneficiary-card";
import CryptoBeneficiaryFilter from "./crypto-beneficiary-filter/crypto-beneficiary-filter";
import type { CryptoBeneficiary } from "./crypto-beneficiary.interface";

const CryptoBeneficiaries = () => {
  const {
    handleSearchChange,
    beneficiaries,
    beneficiaryToDelete,
    walletToDelete,
    handleNavigateToAddBeneficiary,
    handleAddAnotherWallet,
    handleApplyFilter,
    handleResetFilter,
    handleDeleteWallet,
    handleConfirmDeleteWallet,
    handleCloseDeleteWalletAlert,
    handleViewWallet,
    handleCloseDeleteAlert,
    handleConfirmDelete,
    isFilterDrawerOpen,
    handleOpenFilterDrawer,
    handleCloseFilterDrawer,
    isLoading,
    isError,
    error,
  } = useCryptoBeneficiary();

  if (isLoading) {
    return (
      <Box
        sx={{
          width: "100%",
          px: { xs: 2, sm: 3, md: 0 },
          display: "flex",
          justifyContent: "center",
          py: 4,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ width: "100%", px: { xs: 2, sm: 3, md: 0 } }}>
        <ApiErrorState
          messageVisibility
          message={
            error
              ? ((error as any)?.data?.message ?? (error as any)?.message)
              : "Something went wrong"
          }
        />
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%", px: { xs: 2, sm: 3, md: 0 } }}>
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        gap={{ xs: 1.5, sm: 1.5, md: 0 }}
        flexWrap={"wrap"}
        alignItems={{ xs: "flex-start", sm: "center" }}
      >
        <CommonSearch
          label="Search by Coin, network..."
          backgroundColor="white"
          startAdornment
          setSearchBy={handleSearchChange}
          width={"375px"}
        />

        <Box display="flex" gap={1}>
          <Button
            variant="outlined"
            size="medium"
            color="primary"
            startIcon={<FilterButtonIcon />}
            onClick={handleOpenFilterDrawer}
          >
            Filter
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleNavigateToAddBeneficiary}
          >
            Add Beneficiary
          </Button>
        </Box>
      </Box>

      <Box sx={{ mt: 1.5 }}>
        {beneficiaries.length > 0 ? (
          <Grid2 container spacing={3}>
            {beneficiaries.map(
              (beneficiary: CryptoBeneficiary, index: number) => (
                <Grid2 key={beneficiary.id} size={{ xs: 12, md: 6 }}>
                  <CryptoBeneficiaryCard
                    beneficiary={beneficiary}
                    index={index}
                    onAddAnotherWallet={handleAddAnotherWallet}
                    onDeleteWallet={handleDeleteWallet}
                    onViewWallet={handleViewWallet}
                  />
                </Grid2>
              ),
            )}
          </Grid2>
        ) : (
          <Box
            sx={{
              mt: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="textSm" color="grayscale.500">
              No crypto beneficiaries found.
            </Typography>
          </Box>
        )}
      </Box>

      {!!beneficiaryToDelete && (
        <Alerts
          open={!!beneficiaryToDelete}
          type="delete"
          title="Delete Beneficiary"
          message="Are you sure you want to delete this beneficiary? This action cannot be undone."
          onAccept={handleConfirmDelete}
          onClose={handleCloseDeleteAlert}
          onReject={handleCloseDeleteAlert}
          acceptText="Delete"
          rejectText="Cancel"
          acceptButtonProps={{ color: "error" }}
        />
      )}
      {!!walletToDelete && (
        <Alerts
          open={!!walletToDelete}
          type="delete"
          title="Delete Wallet"
          message="Are you sure you want to delete this wallet? This action cannot be undone."
          onAccept={handleConfirmDeleteWallet}
          onClose={handleCloseDeleteWalletAlert}
          onReject={handleCloseDeleteWalletAlert}
          acceptText="Delete"
          rejectText="Cancel"
          acceptButtonProps={{ color: "error" }}
        />
      )}
      <CryptoBeneficiaryFilter
        isDrawerOpen={isFilterDrawerOpen}
        onClose={handleCloseFilterDrawer}
        onApply={handleApplyFilter}
        onReset={handleResetFilter}
      />
    </Box>
  );
};

export default CryptoBeneficiaries;
