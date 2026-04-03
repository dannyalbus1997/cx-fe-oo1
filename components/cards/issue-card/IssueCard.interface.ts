import { SxProps } from "@mui/material";

export interface IssueCardI {
  title: string;
  status: string;
  type?: "default" | "success" | "update" | "warning" | "error" | undefined;
  content?: string;
  icon?: string | React.ReactNode;
  sx?: SxProps;
  count?: string | number;
  location?: string;
  date?: string | number | Date;
  time?: boolean;
  dateTime?: boolean;
  taskType?: string;
  createdByName?: string;
  isLocation?: boolean;
  isRecentlyOpen?: boolean;
  isLocated?: boolean;
  located?: string;
}
