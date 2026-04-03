import type { SxProps, Theme } from "@mui/material";

export const fiatCardsStyles = {
  container: {
    mt: 2,
  },
  card: (isSelected: boolean): SxProps<Theme> => ({
    minHeight: "110px",
    borderRadius: "16px",
    border: "1px solid",
    borderColor: isSelected ? "secondary.800" : "transparent",
    padding: { xxs: "14px 16px", sm: "16px 24px" },
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    backgroundColor: "common.white",
    cursor: "pointer",
    transition:
      "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.1s ease",
    "&:hover": {
      borderColor: isSelected ? "secondary.800" : "grayscale.300",
    },
  }),
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 1,
  },
  flagIcon: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  checkMarkBox: {
    width: "22px",
    height: "22px",
    borderRadius: "999px",
    backgroundColor: "primary.800",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },
  checkMarkIcon: {
    fontSize: "14px",
    color: "common.white",
  },
  content: {
    display: "flex",
    flexDirection: { xxs: "column", sm: "row" },
    justifyContent: { xxs: "unset", sm: "space-between" },
    alignItems: { xxs: "flex-start", sm: "flex-start" },
    gap: { xxs: 1, sm: 2 },
  },
  currencyText: {
    color: "grayscale.900",
    mb: 0.5,
  },
  accountIdText: {
    color: "grayscale.500",
  },
  amountText: {
    color: "grayscale.900",
    alignSelf: { xxs: "flex-start", sm: "flex-end" },
  },
  requestCard: {
    minHeight: "120px",
    borderRadius: "16px",
    border: "2px dashed",
    borderColor: "grayscale.300",
    padding: { xxs: "14px 16px", sm: "26px 16px" },
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "common.white",
    cursor: "pointer",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
      borderColor: "grayscale.400",
      boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
    },
  },
  requestCardText: {
    color: "grayscale.700",
    textAlign: "center",
  },
};
