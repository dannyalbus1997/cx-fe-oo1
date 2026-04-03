"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const LiveIcon = (props: IconProps) => {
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
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_20019_85386)">
          <path
            d="M10.6249 5.00065C10.6249 4.65547 10.3451 4.37565 9.99992 4.37565C9.65474 4.37565 9.37492 4.65547 9.37492 5.00065V10.0007C9.37492 10.3458 9.65474 10.6257 9.99992 10.6257H13.7499C14.0951 10.6257 14.3749 10.3458 14.3749 10.0007C14.3749 9.65547 14.0951 9.37565 13.7499 9.37565H10.6249V5.00065Z"
            fill="#16A34A"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.99992 0.208984C4.59213 0.208984 0.208252 4.59286 0.208252 10.0007C0.208252 15.4084 4.59213 19.7923 9.99992 19.7923C15.4077 19.7923 19.7916 15.4084 19.7916 10.0007C19.7916 4.59286 15.4077 0.208984 9.99992 0.208984ZM1.45825 10.0007C1.45825 5.28322 5.28249 1.45898 9.99992 1.45898C14.7174 1.45898 18.5416 5.28322 18.5416 10.0007C18.5416 14.7181 14.7174 18.5423 9.99992 18.5423C5.28249 18.5423 1.45825 14.7181 1.45825 10.0007Z"
            fill="#16A34A"
          />
        </g>
        <defs>
          <clipPath id="clip0_20019_85386">
            <rect width="20" height="20" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </SvgIcon>
  );
};

export default LiveIcon;
