"use client";

import { TextFieldProps } from "@mui/material";

export interface DateRangePickerFieldPropsI {
  name: string;
  label: string;
  variant?: TextFieldProps["variant"];
  required?: boolean;
  size?: "small" | "medium";
  fullWidth?: boolean;
  selectionRange?: {
    startDate: Date | null;
    endDate: Date | null;
    key: "selection";
  };
  hasSubmitButton?: boolean;
  disableSubmitButton?: boolean;
  handleSubmitButton?: (...args: any[]) => void;
  cancelBtnEffect?: (...args: any[]) => void;
  placeholder?: string;
  onChangeHandler?: (...args: any[]) => void;
  [key: string]: any;
}
