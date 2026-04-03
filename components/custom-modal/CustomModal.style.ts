import type { Theme } from "@mui/material";

export const styles = {
  dialogPaperStyle: {
    borderRadius: "24px",
    padding: "24px",
    border: 1,
    borderColor: "grayscale.200",
  },
  closeIcon: {
    ml: "auto",
    cursor: "pointer",
    fontSize: "24px",
    color: "grayscale.500",
  },
  head: { display: "flex", alignItems: "center", gap: "16px", flex: 1 },
  cancelBtn: (theme: Theme) => ({
    width: { sm: "50%", xs: "100%" },
    background: `${theme.palette.common.white}`,
    border: 1,
    borderColor: "grayscale.300",
    fontWeight: "500",
    borderRadius: "10px",
  }),
  buttonSizeStyles: {
    small: {
      fontSize: "14px",
      height: "40px",
      padding: "8px 12px",
    },
    medium: {
      fontSize: "16px",
      height: "40px",
      padding: "6px 16px",
    },
    large: {
      fontSize: "16px",
      height: "48px",
      padding: "12px 24px",
    },
  },
};
