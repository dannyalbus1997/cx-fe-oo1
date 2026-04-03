"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const SearchIcon = (props: IconProps) => {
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
          d="M15.6846 9.1763C15.6846 12.7708 12.7708 15.6846 9.1763 15.6846C5.58185 15.6846 2.66797 12.7708 2.66797 9.1763C2.66797 5.58185 5.58185 2.66797 9.1763 2.66797C12.7708 2.66797 15.6846 5.58185 15.6846 9.1763Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M18.3267 15.7917C18.0517 15.2833 17.4683 15 16.685 15C16.0933 15 15.585 15.2417 15.285 15.6583C14.985 16.075 14.9183 16.6333 15.1017 17.1917C15.46 18.275 16.085 18.5167 16.4267 18.5583C16.4767 18.5667 16.5267 18.5667 16.585 18.5667C16.9517 18.5667 17.5183 18.4083 18.0683 17.5833C18.51 16.9417 18.5933 16.3 18.3267 15.7917Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default SearchIcon;
