"use client";

import { Button as MUIButton, ButtonProps } from "@mui/material";
import { styled } from "@mui/material/styles";

interface CustomButtonProps extends ButtonProps {
  capitalize?: boolean;
}

const CustomButton = styled(MUIButton, {
  shouldForwardProp: (prop) => prop !== "capitalize",
})<CustomButtonProps>(({ size, startIcon, endIcon, capitalize = false }) => ({
  textTransform: capitalize ? "capitalize" : "none",
  boxShadow: "0px 1px 0px 1px rgba(255, 255, 255, 0.12) inset",
  fontWeight: 400,
   
  letterSpacing: "-2%",
  fontSize: "14px",
  borderRadius: "10px",
  ...(size === "medium"
    ? {
        minHeight: "40px",
        padding: "8px 12px",
      }
    : size === "large"
      ? {
          minHeight: "40px",
          padding: "12px 14px",
        }
      : {
          minHeight: "36px",
          padding: "8px 10px",
        }),
  ...((startIcon || endIcon) && {
    display: "flex",
  }),
}));

export default CustomButton;
