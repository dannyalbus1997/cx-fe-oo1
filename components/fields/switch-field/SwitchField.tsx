"use client";
import { FormControlLabel } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import RemoveIcon from "@mui/icons-material/Remove";
import { Toggle } from "./SwitchField.styles";
import { SwitchFieldPropsI } from "./SwitchField.interface";

export default function SwitchField(props: SwitchFieldPropsI) {
  const {
    disabled,
    label,
    labelPlacement = "end",
    onChange,
    helperText = "",
    checked,
    ...other
  } = props;

  return (
    <>
      <FormControlLabel
        label={label}
        labelPlacement={labelPlacement}
        sx={{
          gap: 1,
          marginLeft: "0px !important",
        }}
        control={
          <Toggle
            disabled={disabled}
            checked={checked}
            onChange={onChange}
            icon={<RemoveIcon sx={{ fontSize: 14  }} />}
            checkedIcon={<CheckIcon sx={{ fontSize: 14 }} />}
          />
        }
        {...other}
      />
      {helperText && helperText}
    </>
  );
}
