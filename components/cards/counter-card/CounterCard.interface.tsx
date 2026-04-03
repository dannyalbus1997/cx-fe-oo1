import { ReactNode } from "react";

export interface CounterCardPropsI {
  heading: string;
  icon: ReactNode;
  count: number;
  textColor: string;
}
