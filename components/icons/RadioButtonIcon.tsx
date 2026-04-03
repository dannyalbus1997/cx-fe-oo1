"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const RadioButtonIcon = (props: IconProps) => {
  const {
    width = "22px",
    height = "22px",
    sx = {},
    fill = "common.comet",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <SvgIcon
      sx={{
        width,
        height,
        color: iconColor,
        "&:hover": { color: hoverColor },
        ...sx,
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.00065 0.333344C3.32732 0.333344 0.333984 3.32668 0.333984 7.00001C0.333984 10.6733 3.32732 13.6667 7.00065 13.6667C10.674 13.6667 13.6673 10.6733 13.6673 7.00001C13.6673 3.32668 10.674 0.333344 7.00065 0.333344ZM10.1873 5.46668L6.40732 9.24668C6.31398 9.34001 6.18732 9.39334 6.05398 9.39334C5.92065 9.39334 5.79398 9.34001 5.70065 9.24668L3.81398 7.36001C3.62065 7.16668 3.62065 6.84668 3.81398 6.65334C4.00732 6.46001 4.32732 6.46001 4.52065 6.65334L6.05398 8.18668L9.48065 4.76001C9.67398 4.56668 9.99399 4.56668 10.1873 4.76001C10.3807 4.95334 10.3807 5.26668 10.1873 5.46668Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default RadioButtonIcon;
