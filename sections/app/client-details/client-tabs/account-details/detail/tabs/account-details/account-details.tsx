"use client";

import React from "react";
import { Box, Typography, Button, Grid2 } from "@mui/material";
import { SingleCheckboxField } from "@root/components";
import type { AccountInfoItem } from "../../details.data";

interface AccountDetailsTabProps {
  accountInfo: AccountInfoItem[];
  allowDeposits: boolean;
  allowWithdrawals: boolean;
  handleAllowDepositsChange: (checked: boolean) => void;
  handleAllowWithdrawalsChange: (checked: boolean) => void;
  onUpdateStatus: () => void;
  isUpdating?: boolean;
}

function AccountDetailsTab({
  accountInfo,
  allowDeposits,
  allowWithdrawals,
  handleAllowDepositsChange,
  handleAllowWithdrawalsChange,
  onUpdateStatus,
  isUpdating,
}: AccountDetailsTabProps) {
  return (
    <Box
      sx={{
        backgroundColor: "white",
        borderRadius: "16px",
        p: 3,
        pt: 1,
      }}
    >
      <Grid2 container spacing={3}>
        <Grid2
          size={{ xs: 12, md: 6, lg: 3 }}
          sx={{
            border: "1px solid",
            borderRadius: "16px",
            p: 1.5,
            borderColor: "grayscale.300",
          }}
        >
          <Typography variant="textLgMedium" color="grayscale.900">
            Account Information
          </Typography>
          <Box display="flex" flexDirection="column" gap={1} sx={{ mt: 1.5 }}>
            {accountInfo.map((info, index) => (
              <Box
                key={index}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography
                  variant="textSm"
                  color="text.secondary"
                  sx={{ flex: 1 }}
                >
                  {info.label}:
                </Typography>
                <Typography
                  variant="textSmMedium"
                  color="grayscale.600"
                  sx={{ flex: 1, textAlign: "right" }}
                >
                  {info.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Grid2>

        {/* Right Panel: Account Status */}
        <Grid2
          size={{ xs: 12, md: 6, lg: 3 }}
          sx={{
            border: "1px solid",
            borderRadius: "16px",
            p: 1.5,
            borderColor: "grayscale.300",
          }}
        >
          <Typography variant="textLgMedium" color="grayscale.900">
            Account Status
          </Typography>
          <Box display="flex" flexDirection="column" gap={1}>
            {/* Checkboxes */}
            <Box display="flex" flexDirection="column" gap={0} sx={{ mt: 0.5 }}>
              <SingleCheckboxField
                name="allowDeposits"
                label="Allow Deposits"
                value={allowDeposits}
                onChangeHandler={handleAllowDepositsChange}
              />
              <SingleCheckboxField
                name="allowWithdrawals"
                label="Allow Withdrawals"
                value={allowWithdrawals}
                onChangeHandler={handleAllowWithdrawalsChange}
              />
            </Box>

            {/* Action Buttons */}
            <Box
              display="flex"
              justifyContent="flex-end"
              gap={2}
              sx={{ mt: 4 }}
            >
              <Button
                variant="outlined"
                size="small"
                sx={{
                  minWidth: 70,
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
              <Button
                variant="contained"
                size="small"
                onClick={onUpdateStatus}
                disabled={isUpdating}
                sx={{
                  minWidth: 70,
                  textTransform: "none",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: 400,
                  backgroundColor: "grayscale.900",
                  "&:hover": {
                    backgroundColor: "grayscale.800",
                  },
                  opacity: isUpdating ? 0.8 : 1,
                }}
              >
                {isUpdating ? "Updating..." : "Update"}
              </Button>
            </Box>
          </Box>
        </Grid2>
      </Grid2>
    </Box>
  );
}

export default AccountDetailsTab;
