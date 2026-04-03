import { ReactNode } from "react";

export interface TimerDisplayPropsI {
  formattedTime: string;
  label?: string;
  customStyles?: any;
  children?: ReactNode;
}
