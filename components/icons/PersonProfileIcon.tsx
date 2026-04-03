"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const PersonProfileIcon = (props: IconProps) => {
  const {
    width = "3rem",
    height = "3rem",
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
        width="25"
        height="24"
        viewBox="0 0 25 24"
        fill="none"
      >
        <path
          d="M12.5 12C15.2614 12 17.5 9.76142 17.5 7C17.5 4.23858 15.2614 2 12.5 2C9.73858 2 7.5 4.23858 7.5 7C7.5 9.76142 9.73858 12 12.5 12Z"
          fill="currentColor"
        />
        <path
          d="M12.4999 14.5C7.48991 14.5 3.40991 17.86 3.40991 22C3.40991 22.28 3.62991 22.5 3.90991 22.5H21.0899C21.3699 22.5 21.5899 22.28 21.5899 22C21.5899 17.86 17.5099 14.5 12.4999 14.5Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default PersonProfileIcon;
