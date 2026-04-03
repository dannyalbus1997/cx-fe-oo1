"use client";

import React, { useState, useEffect } from "react";
import { Radio, FormControlLabel, FormHelperText } from "@mui/material";
import CustomLabel from "../../custom-label/CustomLabel";
import { SingleRadioButtonPropsI } from "./SingleRadioButton.interface";

const radioCheckedIcon = (
  <span
    style={{
      display: "inline-block",
      position: "relative",
      width: 25,
      height: 25,
    }}
  >
    {/* Outer circle */}
    <span
      style={{
        display: "inline-block",
        position: "absolute",
        width: 20,
        height: 20,
        border: "2px solid #3327ad",
        borderRadius: "50%",
        background: "white",
        top: 0,
        left: 0,
        boxSizing: "border-box",
      }}
    />
    {/* Filled center */}
    <span
      style={{
        display: "inline-block",
        position: "absolute",
        width: 10,
        height: 10,
        background: "#3327ad",
        borderRadius: "50%",
        top: 5,
        left: 5,
      }}
    />
  </span>
);

const radioIcon = (
  <span
    style={{
      display: "inline-block",
      position: "relative",
      width: 25,
      height: 25,
    }}
  >
    {/* Outer circle */}
    <span
      style={{
        display: "inline-block",
        position: "absolute",
        width: 20,
        height: 20,
        border: "2px solid #3327ad",
        borderRadius: "50%",
        background: "white",
        top: 0,
        left: 0,
        boxSizing: "border-box",
      }}
    />
  </span>
);

const SingleRadioButton = (props: SingleRadioButtonPropsI) => {
  const {
    name,
    label,
    value,
    checked,
    defaultValue = false,
    disabled = false,
    required = false,
    error,
    errorMessage,
    helperText,
    size = "medium",
    // color is not used anymore, keep custom style
    onChangeHandler,
    onBlurHandler,
    onFocusHandler,
    className,
    sx,
    labelPlacement = "end",
    ...other
  } = props;

  const [internalChecked, setInternalChecked] = useState<boolean>(
    checked ?? defaultValue,
  );

  useEffect(() => {
    if (checked !== undefined) {
      setInternalChecked(checked);
    }
  }, [checked]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newChecked = event.target.checked;
    setInternalChecked(newChecked);
    onChangeHandler?.(newChecked, value, event);
  };

  return (
    <>
      <FormControlLabel
        control={
          <Radio
            name={name}
            value={value}
            checked={checked !== undefined ? checked : internalChecked}
            onChange={handleChange}
            onBlur={onBlurHandler}
            onFocus={onFocusHandler}
            disabled={disabled}
            size={size}
            // color prop skipped to force custom style
            className={className}
            sx={{
              p: 0,
              marginRight: "8px",
              ...sx,
              "& .MuiSvgIcon-root": {
                display: "none",
              },
            }}
            icon={radioIcon}
            checkedIcon={radioCheckedIcon}
            {...other}
          />
        }
        label={
          label ? (
            <CustomLabel label={label} required={required} error={error} />
          ) : (
            ""
          )
        }
        labelPlacement={labelPlacement}
        disabled={disabled}
      />
      {(errorMessage || helperText) && (
        <FormHelperText error={error}>
          {errorMessage || helperText}
        </FormHelperText>
      )}
    </>
  );
};

export default SingleRadioButton;
