import { RadioProps } from "@mui/material";

export interface SingleRadioButtonPropsI extends Omit<
  RadioProps,
  "name" | "onChange" | "onBlur" | "onFocus" | "defaultValue"
> {
  name?: string;
  label?: string;
  value?: any;
  checked?: boolean;
  defaultValue?: boolean;
  disabled?: boolean;
  required?: boolean;
  error?: any;
  errorMessage?: string;
  helperText?: string;
  size?: "small" | "medium";
  color?:
    | "primary"
    | "secondary"
    | "error"
    | "info"
    | "success"
    | "warning"
    | "default";
  onChangeHandler?: (
    checked: boolean,
    value: any,
    event?: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  onBlurHandler?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  onFocusHandler?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  className?: string;
  sx?: any;
  labelPlacement?: "end" | "start" | "top" | "bottom";
}
