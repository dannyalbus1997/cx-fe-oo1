"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const ThreeDotsIcon = (props: IconProps) => {
  const {
    width = "20px",
    height = "20px",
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
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8.75 2.08398C8.75 1.39363 9.30964 0.833984 10 0.833984C10.6904 0.833984 11.2501 1.39363 11.2501 2.08398C11.2501 2.77434 10.6904 3.33398 10.0001 3.33398C9.30973 3.33398 8.75 2.77434 8.75 2.08398Z"
          fill="#565656"
        />
        <path
          d="M8.75 10.0007C8.75 9.31029 9.30964 8.75065 10 8.75065C10.6904 8.75065 11.2501 9.31029 11.2501 10.0007C11.2501 10.691 10.6904 11.2507 10.0001 11.2507C9.30973 11.2507 8.75 10.691 8.75 10.0007Z"
          fill="#565656"
        />
        <path
          d="M10 16.6673C9.30964 16.6673 8.75 17.227 8.75 17.9173C8.75 18.6077 9.30964 19.1673 10 19.1673C10.6904 19.1673 11.2501 18.6077 11.2501 17.9173C11.2501 17.227 10.6904 16.6673 10 16.6673Z"
          fill="#565656"
        />
      </svg>
    </SvgIcon>
  );
};

export default ThreeDotsIcon;
