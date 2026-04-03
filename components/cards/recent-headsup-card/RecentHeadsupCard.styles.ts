import { SxProps } from "@mui/material";

export const recentHeadsUpCardStyles = {
  card: (sx?: SxProps): SxProps => ({
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    flexBasis: "250px",
    maxWidth: "300px",
    gap: 2,
    borderRadius: "8px",
    boxShadow: 7,
    backgroundColor: " common.white",
    ...sx,
  }),

  container: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    padding: "5px 16px 15px",
  },

  headerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  titleText: {
    fontWeight: 700,
  },

  bottomRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  avatarRow: {
    display: "flex",
    alignItems: "center",
    gap: "3px",
  },

  avatar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "grey.800",
    borderRadius: "50%",
    width: "30px",
    height: "30px",
  },

  cardContent: {
    "&:last-child": {
      paddingBottom: 0,
      padding: "0px 5px",
    },
  },

  nameText: {
    whiteSpace: "pre-line",
    fontWeight: 600,
  },
};
