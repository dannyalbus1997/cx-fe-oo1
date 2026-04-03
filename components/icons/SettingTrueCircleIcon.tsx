"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const SettingTrueCircleIcon = (props: IconProps) => {
  const {
    width = "24px",
    height = "24px",
    sx = {},
    fill = "currentColor",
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
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M16.7803 9.28033C17.0732 8.98744 17.0732 8.51256 16.7803 8.21967C16.4874 7.92678 16.0126 7.92678 15.7197 8.21967L10.25 13.6893L7.78033 11.2197C7.48744 10.9268 7.01256 10.9268 6.71967 11.2197C6.42678 11.5126 6.42678 11.9874 6.71967 12.2803L9.71967 15.2803C10.0126 15.5732 10.4874 15.5732 10.7803 15.2803L16.7803 9.28033Z"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M11.75 0C5.26065 0 0 5.26065 0 11.75C0 18.2393 5.26065 23.5 11.75 23.5C18.2393 23.5 23.5 18.2393 23.5 11.75C23.5 5.26065 18.2393 0 11.75 0ZM1.5 11.75C1.5 6.08908 6.08908 1.5 11.75 1.5C17.4109 1.5 22 6.08908 22 11.75C22 17.4109 17.4109 22 11.75 22C6.08908 22 1.5 17.4109 1.5 11.75Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default SettingTrueCircleIcon;
