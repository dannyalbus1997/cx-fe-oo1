import { ListItem as MUIListItem } from "@mui/material";
import { CustomListItemPropsI } from "../CustomList.interface";

const CustomListItem = (props: CustomListItemPropsI) => {
  const {
    children,
    customStyles,
    alignItems = "center",
    autoFocus = false,
    component = "li",
    dense = false,
    disableGutters = false,
    disablePadding = false,
    divider = false,
  } = props;

  return (
    <MUIListItem
      alignItems={alignItems}
      autoFocus={autoFocus}
      component={component}
      dense={dense}
      disableGutters={disableGutters}
      disablePadding={disablePadding}
      divider={divider}
      sx={customStyles}
    >
      {children}
    </MUIListItem>
  );
};

export default CustomListItem;
