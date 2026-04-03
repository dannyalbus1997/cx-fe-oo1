import {
  CalendarAlt,
  CalendarExchange,
  Calendar3,
  Calendar6,
  Calendar12,
} from "@root/images";
import type { PeriodOption } from "./statements-interface";

export const PERIOD_OPTIONS: PeriodOption[] = [
  { value: "current-month", label: "Current Month", icon: CalendarAlt },
  { value: "last-month", label: "Last Month", icon: CalendarExchange },
  { value: "3-months", label: "3 Months", icon: Calendar3 },
  { value: "6-months", label: "6 Months", icon: Calendar6 },
  { value: "current-year", label: "Current Year", icon: Calendar12 },
];
