"use client";
import { FormControlLabel, Radio, RadioGroup, useTheme } from "@mui/material";
import { ContainerGridLayout, ItemGridLayout } from "../../layouts";
import { RadioGroupFieldI } from "./RadioGroupField.interface";
import { useState } from "react";

export const RadioGroupField = (props: RadioGroupFieldI) => {
  const {
    value = "",
    onChange,
    name,
    options = [],
    md = 6,
    lg,
    xl,
    disabled = false,
    customStyles,
  } = props;

  const [selectedValue, setSelectedValue] = useState<any>(value);
  const theme = useTheme();

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    newValue: string,
  ) => {
    if (!disabled) {
      setSelectedValue(newValue);
      onChange?.(event, newValue);
    }
  };

  const radioColor =
    theme.palette.tertiary?.[800] || theme.palette.primary.main;

  const gridProps = {
    xs: 12,
    sm: 12,
    md,
    ...(lg && { lg }),
    ...(xl && { xl }),
  };

  return (
    <RadioGroup
      aria-labelledby={`${name}-radio-buttons-group-label`}
      name={name}
      value={selectedValue}
      onChange={handleChange}
      sx={customStyles}
    >
      <ContainerGridLayout spacing={2}>
        {options?.map((option: any) => (
          <ItemGridLayout
            key={option?._id ?? option?.id ?? option?.value}
            {...gridProps}
          >
            <FormControlLabel
              value={option?.value}
              control={
                <Radio
                  disabled={disabled}
                  sx={{
                    color: radioColor,
                    padding: "9px",
                    "&.Mui-checked": {
                      color: radioColor,
                    },
                    "&.Mui-disabled": {
                      color: theme.palette.action.disabled,
                    },
                  }}
                  icon={
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        border: `2px solid ${radioColor}`,
                        backgroundColor: "transparent",
                        display: "inline-block",
                        boxSizing: "border-box",
                      }}
                    />
                  }
                  checkedIcon={
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        border: `2px solid ${radioColor}`,
                        backgroundColor: "transparent",
                        position: "relative",
                        display: "inline-block",
                        boxSizing: "border-box",
                      }}
                    >
                      {/* White ring */}
                      <span
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: "70%",
                          height: "70%",
                          borderRadius: "50%",
                          border: "2px solid white",
                          backgroundColor: "transparent",
                          boxSizing: "border-box",
                        }}
                      />
                      {/* Inner solid circle */}
                      <span
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: "60%",
                          height: "60%",
                          borderRadius: "50%",
                          backgroundColor: radioColor,
                        }}
                      />
                    </span>
                  }
                />
              }
              label={option?.label}
              disabled={disabled}
            />
          </ItemGridLayout>
        ))}
      </ContainerGridLayout>
    </RadioGroup>
  );
};

export default RadioGroupField;
