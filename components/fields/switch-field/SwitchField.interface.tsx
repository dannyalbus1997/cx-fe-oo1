export interface SwitchFieldPropsI {
  disabled?: boolean;
  label?: string;
  labelPlacement?: "start" | "end";
  onChange?: (...args: any) => void;
  helperText?: any;
  checked?: boolean;
  [key: string]: unknown;
}
