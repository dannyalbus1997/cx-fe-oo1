"use client";

import React, { useState, useEffect } from "react";
import { Box, Checkbox, Typography } from "@mui/material";
import { SingleCheckboxFieldPropsI } from "./SingleCheckboxField.interface";
import { CustomLabel } from "../../custom-label";

export const SingleCheckboxField = (props: SingleCheckboxFieldPropsI) => {
  const {
    name,
    required = false,
    label,
    disabled = false,
    value,
    defaultValue = false,
    onChangeHandler,
    onBlurHandler,
    error = false,
    helperText,
    showErrorMessage = false,
    size = "medium",
    color = "primary",
    sx: otherSx,
    ...other
  } = props;

  const [internalChecked, setInternalChecked] = useState<boolean>(
    value ?? defaultValue,
  );

  useEffect(() => {
    if (value !== undefined) {
      setInternalChecked(value);
    }
  }, [value]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean,
  ) => {
    setInternalChecked(checked);
    onChangeHandler?.(checked, event);
  };

  const customCheckedColor = error ? "error.main" : "tertiary.800";

  // Determine if color is a custom hex/rgb color or MUI color name
  const isCustomColor =
    color &&
    typeof color === "string" &&
    !["primary", "secondary", "error", "info", "success", "warning"].includes(
      color,
    );
  const muiColor = error ? "error" : isCustomColor ? "primary" : color;

  return (
    <Box>
      <Box display="flex" alignItems="center" gap={0}>
        <Checkbox
          name={name}
          checked={value !== undefined ? value : internalChecked}
          disabled={disabled}
          onChange={handleChange}
          onBlur={onBlurHandler}
          size={size}
          color={muiColor as any}
          sx={{
            ...(error
              ? {
                  "&.Mui-checked": {
                    color: "error.main",
                  },
                  "&.MuiCheckbox-root": {
                    color: "error.main",
                  },
                  "&.MuiCheckbox-indeterminate": {
                    color: "error.main",
                  },
                }
              : isCustomColor
                ? {
                    "&.Mui-checked": {
                      color: color,
                    },
                    "&.MuiCheckbox-root": {
                      color: color,
                    },
                    "&.MuiCheckbox-root.Mui-checked": {
                      color: color,
                    },
                    "&.MuiCheckbox-indeterminate": {
                      color: color,
                    },
                  }
                : {
                    "&.Mui-checked": {
                      color: customCheckedColor,
                    },
                    "&.MuiCheckbox-root": {
                      color: customCheckedColor,
                    },
                    "&.MuiCheckbox-indeterminate": {
                      color: customCheckedColor,
                    },
                  }),
            "&.MuiCheckbox-colorError.Mui-checked": {
              color: "error.main",
            },
            // Target the root class directly (MUI generated class)
            "&.MuiButtonBase-root.MuiSwitchBase-root.MuiCheckbox-root": {
              ...(isCustomColor &&
                !error && {
                  color: color,
                  "&.Mui-checked": {
                    color: color,
                  },
                  "&.MuiCheckbox-indeterminate": {
                    color: color,
                  },
                }),
            },
            ...(otherSx || {}),
          }}
          {...other}
        />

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
      </Box>

      {showErrorMessage && error && helperText && (
        <Box>
          <Typography variant="caption" color="error">
            {helperText}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default SingleCheckboxField;
