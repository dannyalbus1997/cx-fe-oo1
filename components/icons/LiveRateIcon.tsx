"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const LiveRateIcon = (props: IconProps) => {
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
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="48" height="48" rx="24" fill="#ECEBFE" />
        <path
          d="M28.1674 19.209C27.8222 19.209 27.5424 19.4888 27.5424 19.834C27.5424 20.1792 27.8222 20.459 28.1674 20.459H30.8245L25.6667 25.6168L21.942 21.892C21.8248 21.7748 21.6658 21.709 21.5001 21.709C21.3343 21.709 21.1753 21.7748 21.0581 21.892L15.2248 27.7254C14.9807 27.9695 14.9807 28.3652 15.2248 28.6093C15.4689 28.8533 15.8646 28.8533 16.1087 28.6093L21.5001 23.2179L25.2248 26.9426C25.4689 27.1867 25.8646 27.1867 26.1087 26.9426L31.7088 21.3425L31.7091 24.0007C31.7091 24.3459 31.989 24.6257 32.3341 24.6257C32.6793 24.6256 32.9591 24.3458 32.9591 24.0006L32.9587 19.8339C32.9586 19.4888 32.6788 19.209 32.3337 19.209H28.1674Z"
          fill="#3730A3"
        />
      </svg>
    </SvgIcon>
  );
};

export default LiveRateIcon;
