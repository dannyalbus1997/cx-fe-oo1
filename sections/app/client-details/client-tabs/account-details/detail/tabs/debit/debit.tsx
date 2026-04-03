"use client";

import React from "react";
import { Box, Typography, Grid2, Button } from "@mui/material";
import {
  FormProvider,
  SearchableSelect,
  CommonTextField,
} from "@root/components";
import { useDebit } from "./use-debit";

interface DebitTabProps {
  accountId?: string | null;
}

function DebitTab({ accountId }: DebitTabProps) {
  const {
    methods,
    amount,
    setAmount,
    referenceNumber,
    setReferenceNumber,
    description,
    setDescription,
    transferType,
    transferTypeOptions,
    handlePostTransaction,
    isLoading,
  } = useDebit(accountId);

  return (
    <FormProvider methods={methods}>
      <Box
        sx={{
          backgroundColor: "white",
          borderRadius: "16px",
          p: 3,
          pt: 1,
        }}
      >
        {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1,
          flexWrap: { xs: "wrap", md: "nowrap" },
          gap: 2,
        }}
      >
        <Typography variant="textLgMedium" color="grayscale.950">
          Transfer - Debit
        </Typography>
        <Button
          variant="contained"
          onClick={handlePostTransaction}
          disabled={!transferType || !amount || isLoading || !accountId}
          sx={{
            minWidth: { xs: "100%", md: "150px" },
            textTransform: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 400,
            backgroundColor: "grayscale.900",
            "&:hover": {
              backgroundColor: "grayscale.800",
            },
            "&:disabled": {
              backgroundColor: "grayscale.300",
              color: "grayscale.500",
            },
            height: "40px",
          }}
        >
          {isLoading ? "Posting..." : "Post Transaction"}
        </Button>
      </Box>

      {/* Form Fields */}
      <Grid2 container spacing={2}>
        {/* First Row - Transfer Type, Amount, Reference Number */}
        <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
          <SearchableSelect
            name="transferType"
            label="Transfer Type"
            required
            options={transferTypeOptions}
            getOptionLabel={(option: any) => option?.label ?? ""}
            isOptionEqualToValue={(option: any, value: any) =>
              option?.value === value?.value
            }
            size="small"
            placeholder="Select Transfer Type"
          />
        </Grid2>

        <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
          <CommonTextField
            label="Amount"
            required
            value={amount}
            onChangeHandler={(value) => setAmount(value as string)}
            placeholder="Enter Amount"
            size="small"
            type="number"
          />
        </Grid2>

        <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
          <CommonTextField
            label="Reference Number"
            required
            value={referenceNumber}
            onChangeHandler={(value) => setReferenceNumber(value as string)}
            placeholder="Enter Reference Number"
            size="small"
          />
        </Grid2>

        {/* Second Row - Description */}
        <Grid2 size={{ xs: 12, md: 5 }}>
          <CommonTextField
            label="Description"
            value={description}
            onChangeHandler={(value) => setDescription(value as string)}
            placeholder="Enter Description"
            size="small"
            multiline
            rows={4}
          />
        </Grid2>
      </Grid2>
      </Box>
    </FormProvider>
  );
}

export default DebitTab;

