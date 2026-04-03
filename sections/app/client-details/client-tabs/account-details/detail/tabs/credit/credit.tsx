"use client";

import React from "react";
import { Box, Typography, Grid2, Button } from "@mui/material";
import {
  FormProvider,
  SearchableSelect,
  RHFTextField,
  RhfCheckbox,
} from "@root/components";
import { useCredit } from "./use-credit";

interface CreditTabProps {
  accountId?: string | null;
}

function CreditTab({ accountId }: CreditTabProps) {
  const {
    methods,
    transferTypeOptions,
    isIncomingFunds,
    handleCancel,
    handlePostTransaction,
    isLoading,
    isPostDisabled,
  } = useCredit(accountId);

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
            Transfer - Credit
          </Typography>
          <Button
            variant="contained"
            onClick={handlePostTransaction}
            disabled={isPostDisabled}
            sx={{
              minWidth: { xs: "100%", md: "150px" },
              textTransform: "none",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 400,
              backgroundColor: "grayscale.900",
              "&:hover": { backgroundColor: "grayscale.800" },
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

        <Grid2 container spacing={2}>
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
            {/* Incoming Funds – commented out (code kept, not rendered) */}
            {false && isIncomingFunds && (
              <>
                <Box sx={{ mt: 1.5 }}>
                  <RHFTextField
                    name="senderBankName"
                    label="Sender Bank Name"
                    required
                    placeholder="Sender Bank Name*"
                    size="small"
                  />
                </Box>
                <Box sx={{ mt: 1.5 }}>
                  <RHFTextField
                    name="referenceNumber"
                    label="Reference Number"
                    required
                    placeholder="Reference Number"
                    size="small"
                  />
                </Box>
                <Box sx={{ mt: 1.5 }}>
                  <RHFTextField
                    name="description"
                    label="Description"
                    placeholder="Enter Description"
                    size="small"
                    multiline
                    rows={4}
                  />
                </Box>
                <Box sx={{ mt: 1.5 }}>
                  <RhfCheckbox name="feesApply" label="Fees Apply" />
                </Box>
              </>
            )}
          </Grid2>

          {false && isIncomingFunds && (
            <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
              <RHFTextField
                name="senderName"
                label="Sender Name"
                required
                placeholder="Sender Name"
                size="small"
              />
              <Box sx={{ mt: 2 }}>
                <RHFTextField
                  name="senderBankAddress"
                  label="Sender Bank Address"
                  placeholder="Sender Bank Address"
                  size="small"
                />
              </Box>
            </Grid2>
          )}

          {false && isIncomingFunds && (
            <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
              <RHFTextField
                name="senderAddress"
                label="Sender Address"
                placeholder="Sender Address"
                size="small"
              />
              <Box sx={{ mt: 2 }}>
                <RHFTextField
                  name="senderBankBIC"
                  label="Sender Bank BIC/SWIFT"
                  required
                  placeholder="Sender Bank Address"
                  size="small"
                />
              </Box>
            </Grid2>
          )}

          {false && isIncomingFunds && (
            <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
              <RHFTextField
                name="senderAccount"
                label="Sender Account"
                required
                placeholder="Sender Account"
                size="small"
              />
              <Box sx={{ mt: 2 }}>
                <RHFTextField
                  name="amount"
                  label="Amount"
                  required
                  placeholder="0"
                  size="small"
                  type="number"
                />
              </Box>
            </Grid2>
          )}

          <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
            <RHFTextField
              name="amount"
              label="Amount"
              required
              placeholder="Enter Amount"
              size="small"
              type="number"
            />
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
            <RHFTextField
              name="referenceNumber"
              label="Reference Number"
              required
              placeholder="Enter Reference Number"
              size="small"
            />
          </Grid2>
          <Grid2 size={{ xs: 12, md: 5 }}>
            <RHFTextField
              name="description"
              label="Description"
              placeholder="Enter Description"
              size="small"
              multiline
              rows={4}
            />
          </Grid2>
        </Grid2>

        {/* Incoming Funds Cancel button – commented out (code kept, not rendered) */}
        {false && isIncomingFunds && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mt: 3,
            }}
          >
            <Button
              variant="outlined"
              onClick={handleCancel}
              sx={{
                minWidth: 100,
                textTransform: "none",
                borderRadius: "8px",
                borderColor: "grayscale.300",
                color: "grayscale.700",
                fontSize: "14px",
                fontWeight: 400,
                "&:hover": {
                  borderColor: "grayscale.400",
                  backgroundColor: "grayscale.50",
                },
              }}
            >
              Cancel
            </Button>
          </Box>
        )}
      </Box>
    </FormProvider>
  );
}

export default CreditTab;