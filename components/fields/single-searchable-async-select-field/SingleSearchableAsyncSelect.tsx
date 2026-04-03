"use client";

import { useCallback, useState, useEffect } from "react";
import { TextField, Autocomplete } from "@mui/material";
import { CustomLabel } from "../../custom-label";
import { SingleSearchableAsyncSelectFieldPropsI } from "./SingleSearchableAsyncSelect.interface";

export const SingleSearchableAsyncSelectField = (
  props: SingleSearchableAsyncSelectFieldPropsI,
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
    apiQuery,
    queryKey = "search",
    debounceTime = 500,
    value,
    externalParams = {},
    ...other
  } = props;

  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(null);
  const [
    trigger,
    { data, isLoading, isFetching, isError, error: apiError },
  ]: any = apiQuery || [];
  const [debounceTimeout, setDebounceTimeout] = useState<any>(null);
  const triggerWithDebounce = useCallback(
    (newInputValue: string) => {
      if (debounceTimeout) clearTimeout(debounceTimeout);
      const timeout = setTimeout(() => {
        if (trigger) {
          trigger({
            ...(newInputValue && { [queryKey]: newInputValue }),
            ...externalParams,
          });
        }
      }, debounceTime);
      setDebounceTimeout(timeout);
    },
    [debounceTimeout, queryKey, debounceTime, trigger],
  );

  const onChanged = (e: any, newValue: any) => {
    setInternalValue(newValue);
    onChangeHandler?.(e, newValue);
  };

  useEffect(() => {
    if (trigger && !data) {
      trigger({ limit: 50, offset: 0 });
    }
  }, [trigger, data]);

  return (
    <Autocomplete
      freeSolo={freeSolo}
      disabled={disabled}
      id={name}
      open={open}
      size={size}
      onOpen={() => {
        setOpen(true);
        if (trigger && !data) {
          trigger({ limit: 50, offset: 0 });
        }
      }}
      onClose={() => {
        setOpen(false);
      }}
      options={isLoading || isFetching ? [] : data || []}
      onChange={onChanged}
      onBlur={onBlurHandler}
      autoComplete
      noOptionsText={isError ? "Error loading options" : noOptionsText}
      groupBy={groupBy}
      value={value || internalValue}
      getOptionLabel={getOptionLabel}
      isOptionEqualToValue={isOptionEqualToValue}
      loading={isLoading || isFetching}
      onInputChange={(_event: any, newInputValue: any) => {
        if (newInputValue === "") {
          if (trigger) {
            trigger({ ...externalParams });
          }
        } else {
          triggerWithDebounce(newInputValue);
        }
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
            placeholder={placeholder}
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
              ...sx,
            }}
            error={error || isError || apiError}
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

export default SingleSearchableAsyncSelectField;
