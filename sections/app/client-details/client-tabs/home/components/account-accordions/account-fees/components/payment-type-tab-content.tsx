"use client";

import React, { useState, useEffect } from "react";
import { Box, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import FeeConfigurationForm from "./fee-configuration-form";
import { CustomTypography, SwitchField, StackLayout } from "@root/components";

interface FeeField {
  name: string;
  label: string;
  value?: number;
}

interface PaymentTypeTabContentProps {
  paymentType: string;
  incomingFees: FeeField[];
  outgoingFees: FeeField[];
  otherFees: FeeField[];
  exchangeFees: FeeField[];
  onFeeChange?: (section: string, fieldName: string, value: number | undefined) => void;
  onCreateOfferLetter?: () => void;
  onRegisterResetCallback?: (callback: () => void) => void;
  onEnabledChange?: (enabled: boolean) => void;
  enabled?: boolean;
}

const PaymentTypeTabContent: React.FC<PaymentTypeTabContentProps> = ({
  incomingFees,
  outgoingFees,
  otherFees,
  exchangeFees,
  onFeeChange,
  onCreateOfferLetter,
  onRegisterResetCallback,
  onEnabledChange,
  enabled: enabledProp = false,
}) => {
  const [enabled, setEnabled] = useState(enabledProp);

  useEffect(() => {
    setEnabled(enabledProp);
  }, [enabledProp]);

  useEffect(() => {
    if (onRegisterResetCallback) {
      onRegisterResetCallback(() => {
        setEnabled(false);
      });
    }
  }, [onRegisterResetCallback]);

  const renderCreateOfferLetterButton = (marginTop: boolean = false) => (
    <Box sx={{ display: "flex", justifyContent: "flex-end", mb: marginTop ? 0 : 3, mt: marginTop ? 3 : 0 }}>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onCreateOfferLetter}
        disabled={!enabled}
        sx={{
          backgroundColor: "grayscale.900",
          color: "common.white",
          textTransform: "none",
          "&:hover": {
            backgroundColor: "grayscale.800",
          },
          "&.Mui-disabled": {
            backgroundColor: "grayscale.400",
            color: "common.white",
          },
        }}
      >
        Create Offer Letter
      </Button>
    </Box>
  );

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <StackLayout
          direction="row"
          justifyContent="flex-end"
          alignItems="center"
          spacing={1}
        >
          <CustomTypography variant="textMd" customStyles={{ color: "grayscale.900" }}>
            {enabled ? "Enabled" : "Disabled"}
          </CustomTypography>
          <SwitchField
            checked={enabled}
            onChange={(e) => {
              const isChecked = e.target.checked;
              setEnabled(isChecked);
              onEnabledChange?.(isChecked);
            }}
          />
        </StackLayout>
      </Box>

      {!enabled && renderCreateOfferLetterButton(false)}

      {enabled && (
        <>
          <FeeConfigurationForm
            incomingFees={incomingFees}
            outgoingFees={outgoingFees}
            otherFees={otherFees}
            exchangeFees={exchangeFees}
            onChange={onFeeChange}
          />
          {renderCreateOfferLetterButton(true)}
        </>
      )}
    </Box>
  );
};

export default PaymentTypeTabContent;

