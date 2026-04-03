"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const MobileViewIcon = (props: IconProps) => {
  const {
    width = "20x",
    height = "20px",
    sx = {},
    fill = "primary.main",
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
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.532 1.66699H6.46536C4.16536 1.66699 3.33203 2.50033 3.33203 4.84199V15.1587C3.33203 17.5003 4.16536 18.3337 6.46536 18.3337H13.5237C15.832 18.3337 16.6654 17.5003 16.6654 15.1587V4.84199C16.6654 2.50033 15.832 1.66699 13.532 1.66699ZM9.9987 16.0837C9.1987 16.0837 8.54036 15.4253 8.54036 14.6253C8.54036 13.8253 9.1987 13.167 9.9987 13.167C10.7987 13.167 11.457 13.8253 11.457 14.6253C11.457 15.4253 10.7987 16.0837 9.9987 16.0837ZM11.6654 5.20866H8.33203C7.99036 5.20866 7.70703 4.92533 7.70703 4.58366C7.70703 4.24199 7.99036 3.95866 8.33203 3.95866H11.6654C12.007 3.95866 12.2904 4.24199 12.2904 4.58366C12.2904 4.92533 12.007 5.20866 11.6654 5.20866Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default MobileViewIcon;
