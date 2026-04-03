"use client";

import React from "react";
import {
  IconButton,
  IconButtonProps as MuiIconButtonProps,
  SxProps,
} from "@mui/material";
interface IconButtonProps extends Omit<MuiIconButtonProps, "sx" | "size"> {
  icon: React.ReactNode;
  size?: "small" | "medium" | "large";
  sx?: SxProps;
}

const CustomIconButton = ({
  icon,
  size = "medium",
  sx = {},
  ...rest
}: IconButtonProps) => {
  return (
    <IconButton
      size={size}
      sx={{
        width: "40px",
        height: "40px",
        backgroundColor: "transparent",
        borderRadius: "50%",
        "&:hover": {
          backgroundColor: "transparent",
        },
        ...sx,
      }}
      {...rest}
    >
      {icon}
    </IconButton>
  );
};

export default CustomIconButton;
