"use client";

import React from "react";
import { Box, TextField, MenuItem, Typography } from "@mui/material";
import { CustomModal, CommonTextField } from "@root/components";
import { ArrowDownIcon } from "@root/components/icons";

interface TransactionDetailsModalsProps {
  isAttachTagsOpen: boolean;
  setIsAttachTagsOpen: (value: boolean) => void;
  category: string;
  setCategory: (value: string) => void;
  tagName: string;
  setTagName: (value: string) => void;
  onAttachTags: () => void | Promise<void>;
  isAttachingTags?: boolean;
  transactionData?: any;
}

const TransactionDetailsModals: React.FC<TransactionDetailsModalsProps> = ({
  isAttachTagsOpen,
  setIsAttachTagsOpen,
  category,
  setCategory,
  tagName,
  setTagName,
  onAttachTags,
  isAttachingTags = false,
  transactionData,
}) => {
  const currency = transactionData?.data?.transaction?.currency ?? "-";

  return (
    <>
      {/* Attach Tags Modal - Main / Header */}
      <CustomModal
        open={isAttachTagsOpen}
        onClose={() => {
          setIsAttachTagsOpen(false);
          setCategory("");
          setTagName("");
        }}
        isLoading={isAttachingTags}
        title="Attach Tags"
        acceptText="Save"
        rejectText="Cancel"
        onAccept={async () => {
          await onAttachTags();
          setIsAttachTagsOpen(false);
        }}
        onReject={() => {
          setIsAttachTagsOpen(false);
          setCategory("");
          setTagName("");
        }}
        acceptButtonProps={{
          variant: "contained",
          disabled: isAttachingTags,
          ...(isAttachingTags && { "aria-busy": true }),
          sx: {
            border: "1px solid",
            borderColor: "primary.main",
            backgroundColor: "primary.main",
            color: "common.white",
            "&:hover": {
              backgroundColor: "primary.main",
              borderColor: "primary.main",
            },
          },
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <Box>
            <Typography variant="textSmMedium" color="grayscale.800" sx={{ mb: 1 }}>
              Currency
            </Typography>
            <CommonTextField
              name="currency"
              value={currency ?? "-"}
              disabled
              fullWidth
              sx={{
                "& .MuiInputBase-root": {
                  borderRadius: "10px",
                  backgroundColor: "grayscale.50",
                  height: 40,
                },
                "& .MuiInputBase-input": {
                  py: 0.5,
                },
              }}
            />
          </Box>

          <Box>
            <Typography variant="textSmMedium" color="grayscale.800" sx={{ mb: 1 }}>
              Category
            </Typography>
            <TextField
              select
              fullWidth
              size="small"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  height: 40,
                },
                "& .MuiSelect-select": {
                  py: 0.5,
                  pr: 4,
                },
                "& .MuiSelect-icon": {
                  right: "32px !important",
                },
              }}
              SelectProps={{
                IconComponent: ArrowDownIcon as React.ElementType,
              }}
            >
              <MenuItem value="" disabled>
                Select
              </MenuItem>
              <MenuItem value="Revenue">Revenue</MenuItem>
              <MenuItem value="Cost">Cost</MenuItem>
              <MenuItem value="Funds Out">Funds Out</MenuItem>
              <MenuItem value="Funds In">Funds In</MenuItem>
            </TextField>
          </Box>

          <Box>
            <Typography variant="textSmMedium" color="grayscale.800" sx={{ mb: 1 }}>
              Tag Name
            </Typography>
            <TextField
              select
              fullWidth
              size="small"
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  height: 40,
                },
                "& .MuiSelect-select": {
                  py: 0.5,
                  pr: 4,
                },
                "& .MuiSelect-icon": {
                  right: "32px !important",
                },
              }}
              SelectProps={{
                IconComponent: ArrowDownIcon as React.ElementType,
              }}
            >
              <MenuItem value="" disabled>
                Select
              </MenuItem>
              <MenuItem value="Account Closure">Account Closure</MenuItem>
              <MenuItem value="Monthly Maintenance">Monthly Maintenance</MenuItem>
              <MenuItem value="Onboarding">Onboarding</MenuItem>
              <MenuItem value="Transaction">Transaction</MenuItem>
            </TextField>
          </Box>
        </Box>
      </CustomModal>
    </>
  );
};

export default TransactionDetailsModals;
