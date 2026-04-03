interface OptionsI {
  _id?: string;
  id?: string;
  label?: string | any;
  value?: string | boolean | number;
}

export interface MultiSelectCheckboxFieldPropsI {
  name?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  options: OptionsI[];
  value?: (string | boolean | number)[];
  defaultValue?: (string | boolean | number)[];
  onChangeHandler?: (
    selectedValues: (string | boolean | number)[],
    event?: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  onBlurHandler?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  error?: boolean;
  helperText?: string;
  showErrorMessage?: boolean;
  size?: "small" | "medium";
  color?: "primary" | "secondary" | "error" | "info" | "success" | "warning";
  md?: number;
  lg?: number;
  xl?: number;
  customStyles?: any;
  sx?: any;
}
