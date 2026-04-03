"use client";

import { useState } from "react";
import { TextField, Autocomplete, Checkbox, ListItemText } from "@mui/material";
import { CustomLabel } from "../../custom-label";
import { MultipleSearchableSelectFieldPropsI } from "./MultipleSearchableSelectField.interface";

export const MultipleSearchableSelectField = (
  props: MultipleSearchableSelectFieldPropsI,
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
    limitTags = 3,
    onBlurHandler,
    ...other
  } = props;

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);

  const onChanged = (e: any, newValue: any) => {
    onChangeHandler?.({
      e,
      newValue,
      setValue,
    });
    setValue(newValue);
  };

  return (
    <Autocomplete
      disabled={disabled}
      freeSolo={freeSolo}
      id={name}
      limitTags={limitTags}
      multiple
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      options={options ?? []}
      onChange={onChanged}
      onBlur={onBlurHandler}
      autoComplete
      noOptionsText={noOptionsText}
      groupBy={groupBy}
      value={value || []}
      getOptionLabel={getOptionLabel}
      isOptionEqualToValue={isOptionEqualToValue}
      disableCloseOnSelect
      renderOption={(props, option, { selected }) => {
        const { key, ...rest } = props;
        return (
          <li key={key} {...rest}>
            <Checkbox checked={selected} />
            <ListItemText primary={getOptionLabel(option)} />
          </li>
        );
      }}
      {...other}
      renderInput={(params) => (
        <>
          {label && (
            <CustomLabel label={label} required={required} error={error} />
          )}
          <TextField
            {...params}
            label=""
            error={!!error}
            placeholder={placeholder}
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
  );
};

export default MultipleSearchableSelectField;
