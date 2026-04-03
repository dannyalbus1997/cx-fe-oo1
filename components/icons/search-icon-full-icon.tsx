"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const SearchIconFullIcon = (props: IconProps) => {
  const {
    width = "15px",
    height = "15px",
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
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M10.1593 10.8664C9.0835 11.7813 7.68955 12.3333 6.16667 12.3333C2.76091 12.3333 0 9.57242 0 6.16667C0 2.76091 2.76091 0 6.16667 0C9.57242 0 12.3333 2.76091 12.3333 6.16667C12.3333 7.68955 11.7813 9.0835 10.8664 10.1593L14.1869 13.4798C14.3821 13.675 14.3821 13.9916 14.1869 14.1869C13.9916 14.3821 13.675 14.3821 13.4798 14.1869L10.1593 10.8664ZM1 6.16667C1 3.3132 3.3132 1 6.16667 1C9.02014 1 11.3333 3.3132 11.3333 6.16667C11.3333 7.55935 10.7823 8.82334 9.88638 9.7525C9.86055 9.77002 9.836 9.79023 9.81311 9.81311C9.79023 9.836 9.77002 9.86055 9.7525 9.88638C8.82334 10.7823 7.55935 11.3333 6.16667 11.3333C3.3132 11.3333 1 9.02014 1 6.16667Z"
          fill="#565656"
        />
      </svg>
    </SvgIcon>
  );
};

export default SearchIconFullIcon;
