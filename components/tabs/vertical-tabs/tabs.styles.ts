import type { Theme } from "@mui/material";

export const styles = {
  tabsWrapper: ({ palette: { grey, common, mode } }: Theme) => ({
    background: "#FFFFFF",
    border: "1px solid #FFFFFF",
    borderRadius: "12px",
    padding: "10px",
    marginBottom: "10px",
    width: "100%",
    alignItems: "center",
    fontWeight: 500,
    transition: "0.25s ease",
    minHeight: "48px",

    "& .tab_root": {
      marginLeft: "0px !important",
      zIndex: 1,
      textTransform: "none",
      borderRadius: "12px",
      padding: "18px 16px",
      marginBottom: "10px",
      color: grey[600],
      width: "100%",
      alignItems: "center",
      fontWeight: 900,
      transition: "0.25s ease",
      minHeight: "48px",

      "&:hover": {
        // background: grey[300] + ' !important',
      },
    },

    "& ._selected": {
      color: common.white + " !important",
      background: grey[900] + " !important",
      fontWeight: 600,
      transform: "scale(1.01)",
      border: "1px solid #E0E0E0",
    },
  }),
};
