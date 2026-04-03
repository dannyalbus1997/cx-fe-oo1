import { alpha } from "@mui/material";
import type { Theme } from "@mui/material";

export const styles = {
  tabsWrapper: ({ palette: { grey, common, mode, info, primary } }: Theme) => ({
    // background: mode === 'dark' ? grey[900] : grey[200],
    display: "inline-block",
    width: "100%",
    borderBottom: `1px solid ${alpha(grey[300], 1)}`,
    borderRadius: "0px",
    marginBottom: "24px",
    "& ._indicator": {
      height: "2px",
      background: mode === "dark" ? grey[900] : grey[900],
      bottom: 0,
    },
    "& ._root": {
      minHeight: "unset",
      width: "100%",
      "& .MuiTabs-indicator": {
        backgroundColor: mode === "dark" ? grey[600] : grey[700],
      },
      "& .MuiTabs-flexContainer": {
        width: "100%",
      },
    },
    "& .tab_root": {
      marginLeft: "0px !important",
      zIndex: 1,
      padding: "16px 16px",
      borderLeft: "none",
      minHeight: "unset",
      minWidth: "auto",
      textTransform: "capitalize",
      color: mode === "dark" ? grey[500] : grey[600],
      fontSize: "16px",
      fontWeight: 500,
      lineHeight: "24px",
      "&._selected": {
        color: mode === "dark" ? grey[200] : grey[800],
      },
      "&:hover": {
        color: mode === "dark" ? grey[300] : grey[700],
      },
    },
  }),
};
