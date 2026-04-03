"use client";

import React from "react";
import { Box, Grid2, Typography } from "@mui/material";
import {
  Button,
  CommonCard,
  FormProvider,
  RHFTextField,
  SearchableSelect,
  UploadFileForSlide,
} from "@root/components";
import { COIN_OPTIONS, NETWORK_OPTIONS } from "./add-crypto-beneficiary.data";
import { useAddCryptoBeneficiary } from "./use-add-crypto-beneficiary";

const AddCryptoBeneficiary: React.FC = () => {
  const { methods, handleSubmit, onSubmit, handleCancel, isAddingWallet } = useAddCryptoBeneficiary();

  return (
    <Box>
      <Box p={2.4} display="flex" flexDirection="column" gap={1}>
        <Typography variant="xsBold" color="grayscale.800">
          {isAddingWallet ? "Add Another Wallet" : "Add Beneficiary"}
        </Typography>
        <Typography variant="textMd" color="grayscale.500">
          {isAddingWallet
            ? "Add a new wallet to this beneficiary."
            : "Add beneficiary details including name and wallet address."}
        </Typography>
      </Box>
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <CommonCard>
          <Grid2
            container
            spacing={{ xs: 1.5, md: 2.5 }}
            alignItems="flex-start"
          >
            <Grid2 size={{ xs: 12, md: 3 }}>
              <Box  display="flex" flexDirection="column" gap={1}>
                <Typography
                  variant="textLgMedium"
                  color="grayscale.800"
                  sx={{ mb: 0.5 }}
                >
                  Beneficiary Details
                </Typography>
                <Typography variant="textXs" color="grayscale.500">
                  Select whether you're adding a USDT or USDC.
                </Typography>
              </Box>
            </Grid2>

            <Grid2 size={{ xs: 12, md: 9 }}>
              <Grid2 container spacing={{ xs: 1.5, md: 2 }}>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="firstName"
                    label="First Name"
                    placeholder="Enter first name"
                    required
                    disabled={isAddingWallet}
                  />
                </Grid2>

                <Grid2 size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="lastName"
                    label="Last Name"
                    placeholder="Enter last name"
                    required
                    disabled={isAddingWallet}
                  />
                </Grid2>

                <Grid2 size={{ xs: 12, md: 6 }}>



                  <SearchableSelect
                    name="coin"
                    label="Coin"
                    options={COIN_OPTIONS}
                    required
                    getOptionLabel={(option) => option.label}
                    placeholder="Select"
                  />
                </Grid2>

                <Grid2 size={{ xs: 12, md: 6 }}>
                  <SearchableSelect
                    name="network"
                    label="Network"
                    options={NETWORK_OPTIONS}
                    required
                    getOptionLabel={(option) => option.label}
                    placeholder="Select Network"
                  />
                </Grid2>

                <Grid2 size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="walletAddress"
                    label="Wallet Address"
                    placeholder="Enter address"
                    required
                  // sx={{
                  //   "& .MuiOutlinedInput-root": {
                  //     minHeight: { xs: 40, md: 44 },
                  //     "& input": {
                  //       padding: { xs: "8px 12px", md: "10px 12px" },
                  //     },
                  //   },
                  // }}
                  />
                </Grid2>

                <Grid2 size={{ xs: 12 }}>
                  <Typography
                    variant="textSmMedium"
                    color="grayscale.800"
                    sx={{ mb: 1 }}
                  >
                    Attachment
                  </Typography>
                  <UploadFileForSlide
                    name="attachment"
                    labelText="Drag & drop files or Browse"
                    subLabelText="Upload screenshot where wallet address and name are visible"
                  />
                </Grid2>
              </Grid2>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "flex-end",
                  gap: 2,
                  mt: { xs: 3, md: 4 },
                }}
              >
                <Button
                  type="button"
                  variant="outlined"
                  onClick={handleCancel}
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    minWidth: { xs: "100%", sm: 120 },
                  }}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    minWidth: { xs: "100%", sm: 160 },
                  }}
                >
                  {isAddingWallet ? "Add Wallet" : "Add Beneficiary"}
                </Button>
              </Box>
            </Grid2>
          </Grid2>
        </CommonCard>
      </FormProvider>
    </Box>
  );
};

export default AddCryptoBeneficiary;
