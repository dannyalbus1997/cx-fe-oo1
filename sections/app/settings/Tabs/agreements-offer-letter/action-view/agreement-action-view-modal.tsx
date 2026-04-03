"use client";

import { Box, Checkbox, FormControlLabel, Typography } from "@mui/material";
import { CustomModal } from "@root/components";
import { usePutAgreementAndOfferLetterMutation } from "@root/services/app/settings/agreement-and-offer-letter/agreement-and-offer-letter-api";
import { useState } from "react";
import type { AgreementViewModalProps } from "../agreements-interface";
import { AgreementContent } from "./agreement-content";
import toast from "react-hot-toast";

export function AgreementViewModal({
  open,
  onClose,
  onSubmit,
  agreementDate = "11-02-2026 11:07 AM",
  mode = "action",
  signatureInfo,
  id,
  username,
  address,
}: AgreementViewModalProps) {
  const [acknowledged, setAcknowledged] = useState(false);

  const [putAgreementAndOfferLetter, { isLoading }] =
    usePutAgreementAndOfferLetterMutation();

  const handleClose = () => {
    setAcknowledged(false);
    onClose();
  };

  const handleSubmit = async () => {
    if (!id) {
      console.error("Agreement ID is missing");
      return;
    }

    try {
      await putAgreementAndOfferLetter({ id }).unwrap();
      toast.success("Agreement successfully updated");
      if (onSubmit) onSubmit();
      handleClose();
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Something went wrong!");
    }
  };

  const isViewMode = mode === "view";

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Agreement & Offer Letter"
      maxWidth="md"
      rejectText="Cancel"
      acceptText="Submit"
      onReject={handleClose}
      onAccept={handleSubmit}
      acceptButtonProps={{ color: "primary" }}
      acceptButtonDisabled={!acknowledged || isLoading}
      hideFooter={isViewMode}
    >
      <Box
        sx={{
          maxHeight: "60vh",
          overflow: "auto",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        }}
      >
        <AgreementContent
          agreementDate={agreementDate}
          signatureInfo={signatureInfo}
          username={username}
          address={address}
        />

        {!isViewMode && (
          <Box sx={{ mt: 3, mb: 1 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  sx={{
                    color: "secondary.800",
                    "&.Mui-checked": {
                      color: "secondary.800",
                    },
                  }}
                />
              }
              label={
                <Typography variant="body2" color="grayscale.700">
                  I have acknowledge and agree to all the terms, conditions and
                  statements outlined above.
                </Typography>
              }
            />
          </Box>
        )}
      </Box>
    </CustomModal>
  );
}
