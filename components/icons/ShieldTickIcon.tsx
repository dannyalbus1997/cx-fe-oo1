"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const ShieldTickIcon = (props: IconProps) => {
  const {
    width = "24px",
    height = "24px",
    sx = {},
    fill = "grey.600",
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
        width="20"
        height="21"
        viewBox="0 0 20 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.4487 3.93385L10.8654 2.21719C10.3904 2.04219 9.61536 2.04219 9.14036 2.21719L4.55703 3.93385C3.6737 4.26719 2.95703 5.30052 2.95703 6.24219V12.9922C2.95703 13.6672 3.3987 14.5589 3.94036 14.9589L8.5237 18.3839C9.33203 18.9922 10.657 18.9922 11.4654 18.3839L16.0487 14.9589C16.5904 14.5505 17.032 13.6672 17.032 12.9922V6.24219C17.0404 5.30052 16.3237 4.26719 15.4487 3.93385ZM12.8987 8.60052L9.31536 12.1839C9.19036 12.3089 9.03203 12.3672 8.8737 12.3672C8.71536 12.3672 8.55703 12.3089 8.43203 12.1839L7.0987 10.8339C6.85703 10.5922 6.85703 10.1922 7.0987 9.95052C7.34036 9.70885 7.74036 9.70885 7.98203 9.95052L8.88203 10.8505L12.0237 7.70885C12.2654 7.46719 12.6654 7.46719 12.907 7.70885C13.1487 7.95052 13.1487 8.35885 12.8987 8.60052Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default ShieldTickIcon;
