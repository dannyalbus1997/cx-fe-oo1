interface OptionsI {
  _id?: string;
  id?: string;
  label?: string | any;
  value?: string | boolean | number;
}

export interface RadioGroupFieldI {
  defaultValue?: any;
  value?: any;
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    value: string,
  ) => void;
  name?: string;
  options: OptionsI[];
  md?: number;
  lg?: number;
  xl?: number;
  disabled?: boolean;
  customStyles?: any;
}
