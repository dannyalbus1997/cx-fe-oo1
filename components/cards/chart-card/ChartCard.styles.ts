import { SxProps, Theme } from "@mui/material";

export const chartCardStyles = {
  card: (sx?: SxProps): SxProps => ({
    display: "flex",
    flexGrow: 1,
    flexBasis: 300,
    justifyContent: "space-between",
    width: "100%",
    alignItems: "center",
    padding: "5px 10px",
    borderRadius: "8px",
    border: "1px solid",
    borderColor: "grey.900",
    backgroundColor: "common.white",
    boxShadow: "none",
    ...sx,
  }),

  cardContent: {
    padding: "8px",
    "&.last-child": {
      marginBottom: "0px",
    },
  },

  contentText: {
    whiteSpace: "pre-line",
    fontSize: "14px",
    fontWeight: 500,
  },

  titleText: {
    fontSize: "20px",
    fontWeight: 700,
  },
};
