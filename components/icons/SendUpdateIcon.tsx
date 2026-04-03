"use client";

import React from "react";
import { SvgIcon } from "@mui/material";

const SendUpdateIcon = (props: any) => {
  const {
    width = "32px",
    height = "32px",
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
          d="M26.6217 9.89017L11.6417 2.40017C1.57924 -2.63983 -2.55076 1.49017 2.48924 11.5527L4.01174 14.5977C4.44924 15.4902 4.44924 16.5227 4.01174 17.4152L2.48924 20.4427C-2.55076 30.5052 1.56174 34.6352 11.6417 29.5952L26.6217 22.1052C33.3417 18.7452 33.3417 13.2502 26.6217 9.89017ZM20.9692 17.3102H11.5192C10.8017 17.3102 10.2067 16.7152 10.2067 15.9977C10.2067 15.2802 10.8017 14.6852 11.5192 14.6852H20.9692C21.6867 14.6852 22.2817 15.2802 22.2817 15.9977C22.2817 16.7152 21.6867 17.3102 20.9692 17.3102Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default SendUpdateIcon;
