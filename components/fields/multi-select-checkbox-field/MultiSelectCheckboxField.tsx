"use client";

import React, { useState, useEffect } from "react";
import { Box, Checkbox, FormControlLabel, Typography } from "@mui/material";
import { ContainerGridLayout, ItemGridLayout } from "../../layouts";
import { CustomLabel } from "../../custom-label";
import { MultiSelectCheckboxFieldPropsI } from "./MultiSelectCheckboxField.interface";

export const MultiSelectCheckboxField = (
  props: MultiSelectCheckboxFieldPropsI,
) => {
  const {
    name,
    label,
    required = false,
    disabled = false,
    options = [],
    value,
    defaultValue = [],
    onChangeHandler,
    onBlurHandler,
    error = false,
    helperText,
    showErrorMessage = false,
    size = "medium",
    color = "primary",
    md = 6,
    lg,
    xl,
    customStyles,
    sx,
  } = props;

  const [internalSelectedValues, setInternalSelectedValues] = useState<
    (string | boolean | number)[]
  >(value ?? defaultValue);

  useEffect(() => {
    if (value !== undefined) {
      setInternalSelectedValues(value);
    }
  }, [value]);

  const handleChange = (
    optionValue: string | boolean | number,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const currentValues = value !== undefined ? value : internalSelectedValues;
    const isChecked = currentValues.includes(optionValue);

    let newValues: (string | boolean | number)[];
    if (isChecked) {
      newValues = currentValues.filter((val) => val !== optionValue);
    } else {
      newValues = [...currentValues, optionValue];
    }

    setInternalSelectedValues(newValues);
    onChangeHandler?.(newValues, event);
  };

  const isChecked = (optionValue: string | boolean | number): boolean => {
    const currentValues = value !== undefined ? value : internalSelectedValues;
    return currentValues.includes(optionValue);
  };

  const gridProps = {
    xs: 12,
    sm: 12,
    md,
    ...(lg && { lg }),
    ...(xl && { xl }),
  };

  return (
    <Box sx={sx}>
      {label && (
        <CustomLabel
          label={label}
          required={required}
          error={
            error && helperText
              ? { type: "manual", message: helperText }
              : undefined
          }
        />
      )}

      <ContainerGridLayout spacing={2} customStyles={customStyles}>
        {options?.map((option: any) => {
          const optionValue = option?.value ?? option?._id ?? option?.id;
          const optionLabel = option?.label ?? option?.name ?? "";

          return (
            <ItemGridLayout
              key={option?._id ?? option?.id ?? option?.value ?? optionLabel}
              {...gridProps}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    name={name}
                    checked={isChecked(optionValue)}
                    disabled={disabled}
                    onChange={(e) => handleChange(optionValue, e)}
                    onBlur={onBlurHandler}
                    size={size}
                    color={error ? "error" : color}
                    sx={{
                      "&.Mui-checked": {
                        color: error ? "error.main" : "tertiary.800", // Green color when checked (or error red)
                      },
                      "&.MuiCheckbox-colorError.Mui-checked": {
                        color: "error.main", // Error color when checked
                      },
                    }}
                  />
                }
                label={optionLabel}
                disabled={disabled}
              />
            </ItemGridLayout>
          );
        })}
      </ContainerGridLayout>

      {showErrorMessage && error && helperText && (
        <Box sx={{ mt: 1 }}>
          <Typography variant="caption" color="error">
            {helperText}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default MultiSelectCheckboxField;
