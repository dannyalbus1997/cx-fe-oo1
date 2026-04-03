import { CheckboxProps } from "@mui/material";

export interface SingleCheckboxFieldPropsI extends Omit<
  CheckboxProps,
  "onChange" | "onBlur" | "defaultValue" | "color"
> {
  name?: string;
  required?: boolean;
  disabled?: boolean;
  label?: string;
  value?: boolean;
  defaultValue?: boolean;
  onChangeHandler?: (
    checked: boolean,
    event?: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  onBlurHandler?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  error?: boolean;
  helperText?: string;
  showErrorMessage?: boolean;
  size?: "small" | "medium";
  color?: CheckboxProps["color"] | string;
}
