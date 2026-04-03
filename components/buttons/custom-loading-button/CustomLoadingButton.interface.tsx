import { ReactNode } from "react";

export type ButtonColorI =
  | "inherit"
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "warning"
  | "info";

export type ButtonVariantI = "text" | "outlined" | "contained";

export type ButtonSizeI = "small" | "medium" | "large";

export type ButtonTypeI = "submit" | "button" | "reset";

export type ButtonIconTypeI =
  | "circle"
  | "square"
  | "filter"
  | "restore"
  | "restore"
  | "success"
  | "reject";

export interface CustomLoadingButtonPropsI {
  onClick?: (...arg: any) => void;
  children: ReactNode;
  color?: ButtonColorI;
  customStyles?: any;
  disabled?: boolean;
  loading?: boolean;
  size?: ButtonSizeI;
  type?: ButtonTypeI;
  variant?: ButtonVariantI;
  className?: string;
  primary?: boolean;
  fullWidth?: boolean;
  startIcon?: null | ReactNode;
  buttonLabel?: string;
}
