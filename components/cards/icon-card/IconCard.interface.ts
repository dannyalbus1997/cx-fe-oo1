import { SxProps } from "@mui/material";

export interface IconCardI {
  content?: string;
  avatarSrc?: string | React.ReactNode;
  favorite?: boolean;
  sx?: SxProps;
}
