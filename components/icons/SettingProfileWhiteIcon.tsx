"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const SettingProfileWhiteIcon = (props: IconProps) => {
  const {
    width = "24px",
    height = "24px",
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
        xmlns="http://www.w3.org/2000/svg"
        width="15"
        height="17"
        viewBox="0 0 15 17"
        fill="none"
      >
        <path
          d="M7.29167 0C4.87542 0 2.91667 1.95875 2.91667 4.375C2.91667 6.79125 4.87542 8.75 7.29167 8.75C9.70791 8.75 11.6667 6.79125 11.6667 4.375C11.6667 1.95875 9.70791 0 7.29167 0Z"
          fill="white"
        />
        <path
          d="M7.29206 10C3.73708 10 0.478542 12.2308 0.00628567 15.5366C-0.0193374 15.716 0.0341345 15.8976 0.152845 16.0345C0.271556 16.1714 0.443822 16.25 0.625004 16.25H13.9583C14.1395 16.25 14.3118 16.1714 14.4305 16.0345C14.5492 15.8976 14.6027 15.716 14.5771 15.5366C14.1048 12.2309 10.8471 10 7.29206 10Z"
          fill="white"
        />
      </svg>
    </SvgIcon>
  );
};

export default SettingProfileWhiteIcon;
