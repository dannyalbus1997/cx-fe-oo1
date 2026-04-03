import { ListItemProps, ListProps } from "@mui/material";

export interface CustomListPropsI extends Omit<ListProps, "sx"> {
  customStyles?: any;
}

export interface CustomListItemPropsI extends Omit<ListItemProps, "sx"> {
  customStyles?: any;
}
