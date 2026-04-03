"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const AvgScoreIcon = (props: IconProps) => {
  const {
    width = "20px",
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
        width="72"
        height="72"
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect opacity="0.1" width="72" height="72" rx="36" fill="#8795E8" />
        <path
          d="M35.1654 19.334C26.432 19.334 19.332 26.434 19.332 35.1673C19.332 43.9007 26.432 51.0007 35.1654 51.0007C43.8987 51.0007 50.9987 43.9007 50.9987 35.1673C50.9987 26.434 43.8987 19.334 35.1654 19.334ZM35.1654 38.9173H30.1654C29.482 38.9173 28.9154 38.3507 28.9154 37.6673C28.9154 36.984 29.482 36.4173 30.1654 36.4173H35.1654C35.8487 36.4173 36.4154 36.984 36.4154 37.6673C36.4154 38.3507 35.8487 38.9173 35.1654 38.9173ZM40.1654 33.9173H30.1654C29.482 33.9173 28.9154 33.3507 28.9154 32.6673C28.9154 31.984 29.482 31.4173 30.1654 31.4173H40.1654C40.8487 31.4173 41.4154 31.984 41.4154 32.6673C41.4154 33.3507 40.8487 33.9173 40.1654 33.9173Z"
          fill="currentColor"
        />
        <path
          d="M51.5003 52.665C51.2003 52.665 50.9003 52.5483 50.6836 52.3316L47.5836 49.2316C47.1336 48.7816 47.1336 48.0483 47.5836 47.5816C48.0336 47.1316 48.7669 47.1316 49.2336 47.5816L52.3336 50.6816C52.7836 51.1316 52.7836 51.865 52.3336 52.3316C52.1003 52.5483 51.8003 52.665 51.5003 52.665Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default AvgScoreIcon;
