"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const IdCopyIcon = (props: IconProps) => {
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
        width="24"
        height="22"
        viewBox="0 0 24 22"
        fill="none"
      >
        <path
          d="M16 11.8276V15.6776C16 18.8859 14.6 20.1693 11.1 20.1693H6.9C3.4 20.1693 2 18.8859 2 15.6776V11.8276C2 8.61927 3.4 7.33594 6.9 7.33594H11.1C14.6 7.33594 16 8.61927 16 11.8276Z"
          fill="currentColor"
        />
        <path
          d="M17.1017 1.83594H12.9017C9.85452 1.83594 8.40658 2.81564 8.08245 5.17928C8.00673 5.73144 8.46738 6.1901 9.02471 6.1901H11.1017C15.3017 6.1901 17.2517 7.9776 17.2517 11.8276V13.6492C17.2517 14.2057 17.7086 14.6632 18.2621 14.6054C20.9075 14.3294 22.0017 13.004 22.0017 10.1776V6.3276C22.0017 3.11927 20.6017 1.83594 17.1017 1.83594Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default IdCopyIcon;
