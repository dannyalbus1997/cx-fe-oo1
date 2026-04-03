import { SxProps, Theme } from "@mui/material";
import { ButtonProps } from "@mui/material/Button";
import { ReactNode, ElementType } from "react";

export interface DropdownButtonPropsI extends Omit<ButtonProps, "variant"> {
  dropdownOptions: DropdownOptionI[];
  disabled?: boolean;
  dropdownName?: string | ReactNode;
  hasEndIcon?: boolean;
  btnVariant?: "text" | "outlined" | "contained";
  Variant?: ElementType;
  menuSxProps?: SxProps<Theme>;
  color?:
    | "inherit"
    | "primary"
    | "secondary"
    | "error"
    | "info"
    | "success"
    | "warning";
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onMenuItemClick?: (...args: any) => any;
}

export type DropdownButtonCloseMenuI = (e?: any) => void;

export interface DropdownOptionI {
  _id?: string | number;
  id?: string | number;
  title: string | ReactNode | JSX.Element;
  handleClick?: (closeMenu: DropdownButtonCloseMenuI) => void;
  disabled?: boolean;
  icon?: ReactNode;
  titleSx?: SxProps<Theme>;
}
