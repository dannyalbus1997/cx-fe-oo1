"use client";

import React, { useState, useEffect } from "react";
import { TextField } from "@mui/material";
import { CustomLabel } from "../../custom-label";
import { CommonTextFieldPropsI } from "./CommonTextField.interface";

const CommonTextField = (props: CommonTextFieldPropsI) => {
  const {
    name,
    type = "text",
    variant = "outlined",
    readOnly = false,
    label,
    fullWidth = true,
    required = false,
    error,
    errorMessage,
    helperText,
    value,
    defaultValue,
    placeholder,
    disabled = false,
    maxLength,
    min,
    max,
    step,
    autoComplete,
    autoFocus = false,
    size = "small",
    color = "primary",
    onChangeHandler,
    onBlurHandler,
    className,
    sx,
    inputProps,
    slotProps,
    ...other
  } = props;

  const [internalValue, setInternalValue] = useState<string | number>(
    value || defaultValue || "",
  );

  useEffect(() => {
    if (value !== undefined) {
      setInternalValue(value);
    }
  }, [value]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setInternalValue(newValue);
    onChangeHandler?.(newValue, event);
  };

  return (
    <>
      {label && <CustomLabel label={label} required={required} error={error} />}
      <TextField
        name={name}
        value={value !== undefined ? value : internalValue}
        onChange={handleChange}
        onBlur={onBlurHandler}
        fullWidth={fullWidth}
        error={error}
        helperText={errorMessage || helperText}
        type={type}
        variant={variant}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        size={size}
        color={color}
        className={className}
        sx={{
          ...sx,
          "& .MuiInputBase-root": {
            border: "1px solid",
            borderColor: "grayscale.300",
            borderRadius: "10px",
            transition: "border-color 0.2s",
          },
          "& .MuiInputBase-root.Mui-focused": {
            borderColor: "grayscale.400",
            outline: "none",
            boxShadow: "none",
          },
          "& .MuiInputBase-root:hover": {
            borderColor: "grayscale.400", // maintain same border color on hover (no different border)
          },
          "& .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
          "& .MuiOutlinedInput-notchedOutline.Mui-focused": {
            border: "none",
          },
          "& .MuiInputBase-input": {
            outline: "none",
          },
          "& .MuiInputBase-input:focus": {
            outline: "none",
          },
        }}
        slotProps={{
          ...inputProps,
          maxLength,
          min,
          max,
          step,
          autoComplete,
          readOnly,
        }}
        {...other}
        label=""
      />
    </>
  );
};

export default CommonTextField;
