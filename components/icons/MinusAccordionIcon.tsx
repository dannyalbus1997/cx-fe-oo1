"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const MinusAccordionIcon = (props: IconProps) => {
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
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.125 10.4167C13.4702 10.4167 13.75 10.1368 13.75 9.79167C13.75 9.44649 13.4702 9.16667 13.125 9.16667H6.45833C6.11315 9.16667 5.83333 9.44649 5.83333 9.79167C5.83333 10.1368 6.11315 10.4167 6.45833 10.4167H13.125Z"
          fill="#565656"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9.79167 0C4.38388 0 0 4.38388 0 9.79167C0 15.1995 4.38388 19.5833 9.79167 19.5833C15.1995 19.5833 19.5833 15.1995 19.5833 9.79167C19.5833 4.38388 15.1995 0 9.79167 0ZM1.25 9.79167C1.25 5.07423 5.07423 1.25 9.79167 1.25C14.5091 1.25 18.3333 5.07423 18.3333 9.79167C18.3333 14.5091 14.5091 18.3333 9.79167 18.3333C5.07423 18.3333 1.25 14.5091 1.25 9.79167Z"
          fill="#565656"
        />
      </svg>
    </SvgIcon>
  );
};

export default MinusAccordionIcon;
