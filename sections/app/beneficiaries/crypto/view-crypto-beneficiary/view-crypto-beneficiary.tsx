"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import { Box, CircularProgress, Grid2, Typography } from "@mui/material";
import { CommonCard, CommonDivider, ApiErrorState } from "@root/components";
import { useGetCryptoWalletByIdQuery } from "@services/app/crypto-beneficiaries-api";
import dayjs from "dayjs";

const ViewCryptoBeneficiary = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const {
    data: wallet,
    isLoading,
    isError,
    error,
  } = useGetCryptoWalletByIdQuery({ id: id ?? "" }, { skip: !id });

  const infoRowSx = {
    display: "flex",
    flexDirection: "column",
    gap: 0.6,
  } as const;

  if (isLoading) {
    return (
      <Box
        sx={{
          width: "100%",
          px: { xs: 2, sm: 3, md: 0 },
          mt: { xs: 2, md: 3 },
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
      <Box
        sx={{
          width: "100%",
          px: { xs: 2, sm: 3, md: 0 },
          mt: { xs: 2, md: 3 },
        }}
      >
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

  // Handle both API format (createdAt) and legacy format (dateAdded)
  const dateValue = wallet?.data?.dateAdded ?? wallet?.data?.createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid()
      ? dayjs(dateValue).format("DD/MM/YYYY")
      : (dateValue ?? "");

  // Handle both API format (coin) and legacy format (assetSymbol)
  const assetSymbol = wallet?.data?.coin ?? wallet?.data?.assetSymbol ?? "";

  return (
    <Box
      sx={{ width: "100%", px: { xs: 2, sm: 3, md: 0 }, mt: { xs: 2, md: 3 } }}
    >
      <Typography variant="textLgMedium" color="grayscale.800" sx={{ mb: 0.5 }}>
        Wallet Details
      </Typography><br/>
      <Typography variant="textSm" color="grayscale.500" sx={{ mb: 2 }}>
        View complete wallet information including name and wallet details
      </Typography>

      <CommonCard
        customStyles={{
          mt: 0,
          borderRadius: "14px",
          border: "1px solid",
          borderColor: "grayscale.200",
          boxShadow: "none",
          p: { xs: 2, md: 3 },
        }}
        disableScroll
      >
        <Grid2 container spacing={{ xs: 2, md: 3 }} alignItems="flex-start">
          <Grid2 size={{ xs: 12, md: 3 }}>
            <Typography
              variant="textLgMedium"
              color="grayscale.800"
              sx={{ mb: 0.5 }}
            >
              Beneficiary Details
            </Typography><br/>
            <Typography variant="textSm" color="grayscale.500">
              Select whether you're adding a USDT or USDC
            </Typography>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 9 }}>
            <CommonCard
              customStyles={{
                mt: 0,
                borderRadius: "12px",
                border: "1px solid",
                borderColor: "grayscale.200",
                boxShadow: "none",
                p: { xs: 2, md: 2.4 },
              }}
              disableScroll
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <PersonOutlineIcon
                  sx={{ fontSize: 18, color: "grayscale.700" }}
                />
                <Typography variant="textSmMedium" color="grayscale.800">
                  Beneficiary Details
                </Typography>
              </Box>

              <CommonDivider my={1.6} />

              <Grid2 container spacing={{ xs: 2, md: 3 }}>
                <Grid2 size={{ xs: 12, sm: 6 }}>
                  <Box sx={infoRowSx}>
                    <Typography variant="textXs" color="grayscale.500">
                      First Name
                    </Typography>
                    <Typography variant="textSmMedium" color="grayscale.900">
                      {wallet?.data?.firstName || "-"}
                    </Typography>
                  </Box>
                </Grid2>

                <Grid2 size={{ xs: 12, sm: 6 }}>
                  <Box sx={infoRowSx}>
                    <Typography variant="textXs" color="grayscale.500">
                      Last Name
                    </Typography>
                    <Typography variant="textSmMedium" color="grayscale.900">
                      {wallet?.data?.lastName || "-"}
                    </Typography>
                  </Box>
                </Grid2>

                <Grid2 size={{ xs: 12, sm: 6 }}>
                  <Box sx={infoRowSx}>
                    <Typography variant="textXs" color="grayscale.500">
                      Coin
                    </Typography>
                    <Typography variant="textSmMedium" color="grayscale.900">
                      {assetSymbol || "-"}
                    </Typography>
                  </Box>
                </Grid2>

                <Grid2 size={{ xs: 12, sm: 6 }}>
                  <Box sx={infoRowSx}>
                    <Typography variant="textXs" color="grayscale.500">
                      Network
                    </Typography>
                    <Typography variant="textSmMedium" color="grayscale.900">
                      {wallet?.data?.network || "-"}
                    </Typography>
                  </Box>
                </Grid2>

                <Grid2 size={{ xs: 12 }}>
                  <Box sx={infoRowSx}>
                    <Typography variant="textXs" color="grayscale.500">
                      Wallet Address
                    </Typography>
                    <Typography variant="textSmMedium" color="grayscale.900">
                      {wallet?.data?.walletAddress || "-"}
                    </Typography>
                  </Box>
                </Grid2>

                <Grid2 size={{ xs: 12, sm: 6 }}>
                  <Box sx={infoRowSx}>
                    <Typography variant="textXs" color="grayscale.500">
                      Date Added
                    </Typography>
                    <Typography variant="textSmMedium" color="grayscale.900">
                      {formattedDate || "-"}
                    </Typography>
                  </Box>
                </Grid2>
              </Grid2>
            </CommonCard>

            {wallet?.attachment && (
              <CommonCard
                customStyles={{
                  mt: 2,
                  borderRadius: "12px",
                  border: "1px solid",
                  borderColor: "grayscale.200",
                  boxShadow: "none",
                  p: { xs: 2, md: 2.4 },
                }}
                disableScroll
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <InsertDriveFileOutlinedIcon
                    sx={{ fontSize: 18, color: "grayscale.700" }}
                  />
                  <Typography variant="textSmMedium" color="grayscale.800">
                    Attachment
                  </Typography>
                </Box>

                <CommonDivider my={1.6} />

                <Box
                  sx={{
                    border: "1px solid",
                    borderColor: "grayscale.200",
                    borderRadius: "10px",
                    p: 1.6,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "10px",
                      bgcolor: "primary.50",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <InsertDriveFileOutlinedIcon
                      sx={{ fontSize: 20, color: "primary.800" }}
                    />
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 0.3,
                      minWidth: 0,
                    }}
                  >
                    <Typography
                      variant="textSmMedium"
                      color="grayscale.900"
                      sx={{
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {wallet.data?.attachment}
                    </Typography>
                  </Box>
                </Box>
              </CommonCard>
            )}
          </Grid2>
        </Grid2>
      </CommonCard>
    </Box>
  );
};

export default ViewCryptoBeneficiary;
