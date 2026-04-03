import { ReactNode } from "react";

export interface ItemGridLayoutPropsI {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  customStyles?: any;
  children?: ReactNode;
  gridSize?: "auto" | "grow" | number;
  container?: boolean;
  spacing?: number;
  offset?: any;
}

export interface ContainerGridLayoutPropsI {
  spacing?: any;
  rowSpacing?: number;
  columnSpacing?: number;
  customStyles?: any;
  children?: ReactNode;
}

export interface GridFromLayoutPropsI {
  formFieldsList: any[];
  spacing?: any;
  disabled?: boolean;
  md?: number;
  sm?: number;
  lg?: number;
  xl?: number;
  children?: ReactNode;
  keyField?: string;
}

export interface FlatFromLayoutPropsI {
  formFieldsList: any[];
  disabled?: boolean;
  children?: ReactNode;
  keyField?: string;
  spacing?: any;
}
