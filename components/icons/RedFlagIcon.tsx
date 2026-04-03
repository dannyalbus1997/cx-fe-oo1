"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const RedFlagIcon = (props: IconProps) => {
  const {
    width = "20px",
    height = "20px",
    sx = {},
    fill = "error.main",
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
        width="72"
        height="72"
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          opacity="0.1"
          width="72"
          height="72"
          rx="36"
          fill="currentColor"
        />
        <path
          d="M46.032 36.5507L43.9987 34.5173C43.5154 34.1007 43.232 33.484 43.2154 32.8007C43.182 32.0507 43.482 31.3007 44.032 30.7507L46.032 28.7507C47.7654 27.0173 48.4154 25.3507 47.8654 24.034C47.332 22.734 45.682 22.0173 43.2487 22.0173H25.832V20.584C25.832 19.9007 25.2654 19.334 24.582 19.334C23.8987 19.334 23.332 19.9007 23.332 20.584V51.4173C23.332 52.1007 23.8987 52.6673 24.582 52.6673C25.2654 52.6673 25.832 52.1007 25.832 51.4173V43.284H43.2487C45.6487 43.284 47.2654 42.5507 47.8154 41.234C48.3654 39.9173 47.732 38.2673 46.032 36.5507Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default RedFlagIcon;
