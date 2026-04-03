"use client";

import { useState } from "react";
import { TextField, Autocomplete } from "@mui/material";
import { CustomLabel } from "../../custom-label";
import { SingleSearchableSelectFieldPropsI } from "./SingleSearchableSelectField.interface";

export const SingleSearchableSelectField = (
  props: SingleSearchableSelectFieldPropsI,
) => {
  const {
    name,
    label,
    options = [],
    required = false,
    noOptionsText = "Nothing in the List",
    placeholder,
    freeSolo = false,
    endAdornment = false,
    startAdornment = false,
    onChangeHandler,
    isOptionEqualToValue = (option: any, newValue: any) =>
      option?._id === newValue?._id,
    getOptionLabel = (option: any) => option?.label,
    groupBy = (option: any) => option?.groupBy,
    sx,
    size = "small",
    error,
    disabled = false,
    onBlurHandler,
    value: valueProp,
    onOpen: onOpenProp,
    onInputChange,
    loading,
    ...other
  } = props;

  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(null);
  const isControlled = valueProp !== undefined && valueProp !== null;
  const value = isControlled ? valueProp : internalValue;

  const onChanged = (e: any, newValue: any) => {
    onChangeHandler?.({
      e,
      newValue,
      setValue: setInternalValue,
    });
    if (!isControlled) setInternalValue(newValue);
  };

  return (
    <>
      {/* Inline style to remove unwanted padding from .MuiFilledInput-root */}
      <style>
        {`
          .css-7yn9vh-MuiAutocomplete-root .MuiFilledInput-root {
            padding: 10px !important;
          }
          /* Remove box-shadow, outline, and border on focus for the input and root */
          .MuiAutocomplete-root .MuiInputBase-root:focus-within,
          .MuiAutocomplete-root .MuiInputBase-root.Mui-focused,
          .MuiAutocomplete-root .MuiInputBase-root input:focus,
          .MuiAutocomplete-root .MuiInputBase-root textarea:focus,
          .MuiAutocomplete-root .MuiFilledInput-root:focus-within,
          .MuiAutocomplete-root .MuiFilledInput-root.Mui-focused,
          .MuiAutocomplete-root .MuiFilledInput-root input:focus,
          .MuiAutocomplete-root .MuiFilledInput-root textarea:focus,
          .MuiAutocomplete-root .MuiOutlinedInput-root:focus-within,
          .MuiAutocomplete-root .MuiOutlinedInput-root.Mui-focused,
          .MuiAutocomplete-root .MuiOutlinedInput-root input:focus,
          .MuiAutocomplete-root .MuiOutlinedInput-root textarea:focus {
            box-shadow: none !important;
            outline: none !important;
          }
          /* Remove box-shadow on error state for FilledInput */
          .MuiAutocomplete-root .MuiInputBase-root-MuiFilledInput-root.Mui-error,
          .MuiAutocomplete-root .MuiFilledInput-root.Mui-error {
            box-shadow: none !important;
          }
        `}
      </style>
      <Autocomplete
        freeSolo={freeSolo}
        disabled={disabled}
        id={name}
        open={open}
        size={size}
        onOpen={(event) => {
          setOpen(true);
          onOpenProp?.(event);
        }}
        onClose={() => {
          setOpen(false);
        }}
        options={options}
        onChange={onChanged}
        onBlur={onBlurHandler}
        autoComplete
        noOptionsText={noOptionsText}
        groupBy={groupBy}
        value={value}
        getOptionLabel={getOptionLabel}
        isOptionEqualToValue={isOptionEqualToValue}
        onInputChange={onInputChange}
        loading={loading}
        {...other}
        renderInput={(params) => (
          <>
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
            <TextField
              {...params}
              label=""
              placeholder={placeholder}
              error={!!error}
              helperText={error?.message}
              sx={{
                mt: 0.5,
                ".MuiAutocomplete-input": {
                  color: "grey.400",
                },
                ".MuiAutocomplete-endAdornment .MuiSvgIcon-root": {
                  color: "common.comet",
                  width: "1.5em",
                  height: "1.5em",
                },
                // Override focus style for MUI v5 themes as well
                "&.Mui-focused, & input:focus, & textarea:focus": {
                  boxShadow: "none !important",
                  outline: "none !important",
                  border: "none !important",
                },
                // Error border styling
                "& .MuiOutlinedInput-root": {
                  "&.Mui-error fieldset": {
                    borderWidth: "1px",
                  },
                },
                ...sx,
              }}
              slotProps={{
                input: {
                  ...params?.InputProps,
                  endAdornment: (
                    <>
                      {endAdornment && endAdornment}
                      {params?.InputProps?.endAdornment}
                    </>
                  ),
                  startAdornment: (
                    <>
                      {startAdornment && startAdornment}
                      {params?.InputProps?.startAdornment}
                    </>
                  ),
                },
              }}
            />
          </>
        )}
      />
    </>
  );
};

export default SingleSearchableSelectField;
