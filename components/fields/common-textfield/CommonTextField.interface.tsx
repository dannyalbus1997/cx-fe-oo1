import { TextFieldProps } from "@mui/material";

export interface CommonTextFieldPropsI extends Omit<TextFieldProps, "name"> {
  name?: string;
  type?:
    | "text"
    | "password"
    | "email"
    | "number"
    | "color"
    | "tel"
    | "url"
    | "search";
  readOnly?: boolean;
  label?: string;
  fullWidth?: boolean;
  required?: boolean;
  error?: any;
  errorMessage?: string;
  helperText?: string;
  value?: string | number;
  defaultValue?: string | number;
  placeholder?: string;
  disabled?: boolean;
  maxLength?: number;
  min?: number;
  max?: number;
  step?: number;
  autoComplete?: string;
  autoFocus?: boolean;
  size?: "small" | "medium";
  variant?: "outlined" | "filled" | "standard";
  color?: "primary" | "secondary" | "error" | "info" | "success" | "warning";
  onChangeHandler?: (
    value: string | number,
    event?: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  onBlurHandler?: (event: React.FocusEvent<HTMLInputElement>) => void;
  className?: string;
  sx?: any;
  inputProps?: any;
  slotProps?: any;
}
