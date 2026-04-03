"use client";

import React from "react";
import { Box, IconButton, InputAdornment } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { CommonTextField, CustomTypography, ContainerGridLayout, ItemGridLayout, CommonDivider } from "@root/components";

interface FeeField {
  name: string;
  label: string;
  value?: number;
}

interface FeeSection {
  title: string;
  fields: FeeField[];
}

interface FeeConfigurationFormProps {
  incomingFees: FeeField[];
  outgoingFees: FeeField[];
  otherFees: FeeField[];
  exchangeFees: FeeField[];
  onChange?: (section: string, fieldName: string, value: number | undefined) => void;
}

const FeeConfigurationForm: React.FC<FeeConfigurationFormProps> = ({
  incomingFees,
  outgoingFees,
  otherFees,
  exchangeFees,
  onChange,
}) => {
  const handleChange = (section: string, fieldName: string, value: string | number) => {
    if (value === "" || value === null || value === undefined) {
      onChange?.(section, fieldName, undefined);
    } else {
      const numValue = Number(value);
      onChange?.(section, fieldName, isNaN(numValue) ? undefined : numValue);
    }
  };

  const handleIncrement = (section: string, fieldName: string, currentValue: number | undefined = 0) => {
    const value = currentValue ?? 0;
    const newValue = value + 0.01;
    onChange?.(section, fieldName, newValue);
  };

  const handleDecrement = (section: string, fieldName: string, currentValue: number | undefined = 0) => {
    const value = currentValue ?? 0;
    const newValue = Math.max(0, value - 0.01);
    onChange?.(section, fieldName, newValue);
  };

  const renderFeeField = (field: FeeField, sectionTitle: string, gridSize: { xs: number; sm: number; md: number } = { xs: 12, sm: 6, md: 3 }) => (
    <ItemGridLayout key={field.name} xs={gridSize.xs} sm={gridSize.sm} md={gridSize.md}>
      <CommonTextField
        name={field.name}
        label={field.label}
        type="number"
        value={field.value === 0 ? "" : field.value ?? ""}
        placeholder="0.00"
        size="small"
        onChangeHandler={(value) => handleChange(sectionTitle, field.name, value)}
        slotProps={{
          htmlInput: {
            step: 0.01,
          },
          input: {
            sx: {
              "&::-webkit-inner-spin-button, &::-webkit-outer-spin-button": {
                opacity: 1,
              },
            },
            endAdornment: (
              <InputAdornment position="end">
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.25,
                    mr: 0.5,
                  }}
                >
                  <IconButton
                    size="small"
                    onClick={() => handleIncrement(sectionTitle, field.name, field.value)}
                    sx={{
                      height: "14px",
                      width: "14px",
                      p: 0,
                      
                      minWidth: "14px",
                      "&:hover": {
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    <KeyboardArrowUpIcon sx={{ fontSize: "12px", color: "grayscale.600" }} />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => handleDecrement(sectionTitle, field.name, field.value)}
                    sx={{
                      height: "14px",
                      width: "14px",
                      p: 0,
                      minWidth: "14px",
                      "&:hover": {
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    <KeyboardArrowDownIcon sx={{ fontSize: "12px", color: "grayscale.600" }} />
                  </IconButton>
                </Box>
              </InputAdornment>
            ),
          },
        }}
      />
    </ItemGridLayout>
  );

  const renderFeeSection = (section: FeeSection, showTitle: boolean = true) => (
    <Box sx={{ mb: 1 }}>
      {showTitle && (
        <CustomTypography
          variant="textMdMedium"
          customStyles={{ mb: 1, color: "grayscale.900" }}
        >
          {section.title}
        </CustomTypography>
      )}
      <ContainerGridLayout spacing={1}>
        {section.fields.map((field) => renderFeeField(field, section.title))}
      </ContainerGridLayout>
    </Box>
  );

  return (
    <Box>
      <Box sx={{ mb: 1 }}>
        <ContainerGridLayout spacing={1}>
          <ItemGridLayout xs={12} md={6}>
            <Box>
              <CustomTypography
                variant="textMdMedium"
                customStyles={{ mb: 1, color: "grayscale.900" }}
              >
                Incoming Fees
              </CustomTypography>
              <ContainerGridLayout spacing={1}>
                {incomingFees.map((field) => renderFeeField(field, "Incoming Fees", { xs: 12, sm: 6, md: 6 }))}
              </ContainerGridLayout>
            </Box>
          </ItemGridLayout>
          <ItemGridLayout xs={12} md={6}>
            <Box>
              <CustomTypography
                variant="textMdMedium"
                customStyles={{ mb: 1, color: "grayscale.900" }}
              >
                Outgoing Funds
              </CustomTypography>
              <ContainerGridLayout spacing={1}>
                {outgoingFees.map((field) => renderFeeField(field, "Outgoing Funds", { xs: 12, sm: 6, md: 6 }))}
              </ContainerGridLayout>
            </Box>
          </ItemGridLayout>
        </ContainerGridLayout>
      </Box>

      <CommonDivider my={2} />

      {renderFeeSection({ title: "Other Fees and Limits", fields: otherFees }, false)}

      {renderFeeSection({ title: "Exchange Fees", fields: exchangeFees }, false)}
    </Box>
  );
};

export default FeeConfigurationForm;

