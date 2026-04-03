"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const UploadIcon = (props: IconProps) => {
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
        width="42"
        height="44"
        viewBox="0 0 42 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="42" height="44" rx="8" fill="#E3E2F5" />
        <path
          d="M26.5303 17.5303C26.8232 17.2374 26.8232 16.7626 26.5303 16.4697L21.5303 11.4697C21.3897 11.329 21.1989 11.25 21 11.25C20.8011 11.25 20.6103 11.329 20.4697 11.4697L15.4697 16.4697C15.1768 16.7626 15.1768 17.2374 15.4697 17.5303C15.7626 17.8232 16.2374 17.8232 16.5303 17.5303L20.25 13.8107L20.25 25C20.25 25.4142 20.5858 25.75 21 25.75C21.4142 25.75 21.75 25.4142 21.75 25L21.75 13.8107L25.4697 17.5303C25.7626 17.8232 26.2374 17.8232 26.5303 17.5303Z"
          fill="#312E81"
        />
        <path
          d="M31 21.25C31.4142 21.25 31.75 21.5858 31.75 22C31.75 27.9371 26.9371 32.75 21 32.75C15.0629 32.75 10.25 27.9371 10.25 22C10.25 21.5858 10.5858 21.25 11 21.25C11.4142 21.25 11.75 21.5858 11.75 22C11.75 27.1086 15.8914 31.25 21 31.25C26.1086 31.25 30.25 27.1086 30.25 22C30.25 21.5858 30.5858 21.25 31 21.25Z"
          fill="#312E81"
        />
      </svg>
    </SvgIcon>
  );
};

export default UploadIcon;
