import { List as MUIList } from "@mui/material";
import { CustomListPropsI } from "../CustomList.interface";

const CustomList = (props: CustomListPropsI) => {
  const {
    children,
    customStyles,
    component = "ul",
    dense = false,
    disablePadding = false,
    subheader = null,
  } = props;

  return (
    <MUIList
      component={component}
      dense={dense}
      disablePadding={disablePadding}
      subheader={subheader}
      sx={customStyles}
    >
      {children}
    </MUIList>
  );
};

export default CustomList;
