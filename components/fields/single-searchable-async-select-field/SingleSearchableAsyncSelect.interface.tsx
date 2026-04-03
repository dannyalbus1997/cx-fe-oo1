import { AutocompleteProps, SxProps } from "@mui/material";
import { ReactNode } from "react";

export interface SingleSearchableAsyncSelectFieldPropsI extends Partial<
  Omit<AutocompleteProps<any, any, any, any>, "renderInput" | "options">
> {
  name: string;
  label?: string;
  options?: any[];
  required?: boolean;
  noOptionsText?: string;
  placeholder?: string;
  freeSolo?: boolean;
  endAdornment?: ReactNode;
  startAdornment?: ReactNode;
  onChangeHandler?: (...args: any[]) => void;
  isOptionEqualToValue?: (option: any, newValue: any) => boolean;
  getOptionLabel?: (option: any) => string;
  groupBy?: (option: any) => string;
  size?: "small" | "medium";
  sx?: SxProps;
  value?: any;
  error?: any;
  disabled?: boolean;
  onBlurHandler?: (...args: any[]) => void;
  apiQuery?: any;
  queryKey?: string;
  debounceTime?: number;
  externalParams?: Record<string, any>;
}
