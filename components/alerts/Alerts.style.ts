import { Theme } from "@mui/material";

export const styles = {
  dialogPaperStyle: { borderRadius: "16px", padding: "16px" },
  closeIcon: { ml: "auto", opacity: 0.5, cursor: "pointer" },
  head: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "16px",
    mt: "10px",
  },
  title: {
    color: "primary.dark",
    fontSize: "20px",
    fontWeight: 600,
    lineHeight: "28px",
  },
  subTitle: {
    color: "common.comet",
    textAlign: "center",
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: "24px",
  },
  message: {
    color: "common.comet",
    textAlign: "center",
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "24px",
    padding: { sm: "0 10px", lg: "0 30px" },
  },
  footer: { gap: "10px", display: "flex", justifyContent: "start" },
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
export default styles;
