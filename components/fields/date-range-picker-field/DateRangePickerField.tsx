"use client";

import React from "react";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import {
  Box,
  InputAdornment,
  Popover,
  TextField,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { CustomLabel } from "../../custom-label";
import { DateRangeIcon } from "../../icons";
import { DATE_TIME_FORMATS, otherDateFormat, pxToRem } from "@shared/utils";
import { Button } from "../../buttons";
import CloseIcon from "@mui/icons-material/Close";
import { DateRangePickerFieldPropsI } from "./DateRangePickerField.interface";
import { StyledDateRangePicker } from "./DateRangePickerField.styles";

export const DateRangePickerField = (props: DateRangePickerFieldPropsI) => {
  const {
    name,
    label,
    variant = "outlined",
    selectionRange = {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
    hasSubmitButton = false,
    disableSubmitButton = false,
    handleSubmitButton = undefined,
    placeholder = "Select Date Range",
    cancelBtnEffect = undefined,
    onChangeHandler = undefined,
    error,
    ...other
  } = props;

  const [value, setValue] = useState<any>(selectionRange);
  const theme = useTheme();

  const [anchorElDate, setAnchorElDate] = useState<HTMLButtonElement | null>(
    null,
  );

  const handleClickDate = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElDate(event?.currentTarget);
  };

  const handleCloseDate = () => {
    setAnchorElDate(null);
  };

  const handleClear = () => {
    setValue({
      startDate: null,
      endDate: null,
      key: "selection",
    });
    if (handleSubmitButton) {
      handleSubmitButton?.();
    }
    cancelBtnEffect?.();
  };

  const onChange = (item: any) => {
    onChangeHandler?.({ selected: item?.selection, setValue, handleCloseDate });
    setValue(item?.selection);
  };

  const openDate = Boolean(anchorElDate);
  const idDate = openDate ? "simple-popover" : undefined;

  const { startDate, endDate } = value || {};

  const displayValue =
    startDate && endDate
      ? `${otherDateFormat(startDate, DATE_TIME_FORMATS?.DD_MM_YYYY_FORWARD_SLASH)} - ${otherDateFormat(endDate, DATE_TIME_FORMATS?.DD_MM_YYYY_FORWARD_SLASH)}`
      : "";

  return (
    <>
      {label && (
        <CustomLabel label={label} required={other?.required} error={error} />
      )}
      <TextField
        fullWidth
        variant={variant}
        helperText={error?.message}
        value={displayValue}
        placeholder={placeholder}
        slotProps={{
          input: {
            readOnly: true,
            endAdornment: (
              <InputAdornment position="end">
                {displayValue && (
                  <CloseIcon
                    sx={{
                      color: "custom.darker",
                      cursor: "pointer",
                      fontSize: pxToRem(20),
                    }}
                    onClick={handleClear}
                  />
                )}
                <Box
                  sx={{ cursor: "pointer", mt: 0.5 }}
                  onClick={(e: any) => {
                    handleClickDate?.(e);
                  }}
                >
                  <DateRangeIcon />
                </Box>
              </InputAdornment>
            ),
          },
        }}
        {...other}
      />
      <Popover
        id={idDate}
        open={openDate}
        anchorEl={anchorElDate}
        onClose={handleCloseDate}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <StyledDateRangePicker>
          <DateRange
            {...other}
            editableDateInputs
            moveRangeOnFirstSelection={false}
            ranges={[value]}
            color={theme?.palette?.primary?.main}
            rangeColors={[theme?.palette?.primary?.main]}
            onChange={onChange}
          />
        </StyledDateRangePicker>
        {hasSubmitButton && (
          <Box textAlign={"right"} mb={2} px={2}>
            <Button
              variant="contained"
              disabled={disableSubmitButton}
              onClick={() => {
                handleSubmitButton?.({
                  selected: value,
                  setValue,
                  handleCloseDate,
                });
                handleCloseDate();
              }}
            >
              Submit
            </Button>
          </Box>
        )}
      </Popover>
    </>
  );
};

export default DateRangePickerField;
