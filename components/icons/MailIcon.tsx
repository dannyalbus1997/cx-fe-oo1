"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const MailIcon = (props: IconProps) => {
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
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M22.666 4.66797H9.33268C5.33268 4.66797 2.66602 6.66797 2.66602 11.3346V20.668C2.66602 25.3346 5.33268 27.3346 9.33268 27.3346H22.666C26.666 27.3346 29.3327 25.3346 29.3327 20.668V11.3346C29.3327 6.66797 26.666 4.66797 22.666 4.66797ZM23.2927 12.788L19.1193 16.1213C18.2393 16.828 17.1193 17.1746 15.9993 17.1746C14.8793 17.1746 13.746 16.828 12.8793 16.1213L8.70602 12.788C8.27935 12.4413 8.21268 11.8013 8.54602 11.3746C8.89268 10.948 9.51935 10.868 9.94602 11.2146L14.1193 14.548C15.1327 15.3613 16.8527 15.3613 17.866 14.548L22.0393 11.2146C22.466 10.868 23.106 10.9346 23.4393 11.3746C23.786 11.8013 23.7193 12.4413 23.2927 12.788Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default MailIcon;
