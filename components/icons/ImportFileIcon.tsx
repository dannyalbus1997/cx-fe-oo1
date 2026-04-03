"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const ImportFileIcon = (props: IconProps) => {
  const {
    width = "40px",
    height = "40px",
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
        width="21"
        height="20"
        viewBox="0 0 21 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_9161_90539)">
          <path
            d="M14.5013 7.5H11.1263V11.2L12.8513 9.475C12.9763 9.35 13.1346 9.29167 13.293 9.29167C13.4513 9.29167 13.6096 9.35 13.7346 9.475C13.9763 9.71667 13.9763 10.1167 13.7346 10.3583L10.943 13.15C10.7013 13.3917 10.3013 13.3917 10.0596 13.15L7.26797 10.3583C7.0263 10.1167 7.0263 9.71667 7.26797 9.475C7.50964 9.23333 7.90964 9.23333 8.1513 9.475L9.8763 11.2V7.5H6.5013C3.83464 7.5 2.16797 9.16667 2.16797 11.8333V13.9917C2.16797 16.6667 3.83464 18.3333 6.5013 18.3333H14.493C17.1596 18.3333 18.8263 16.6667 18.8263 14V11.8333C18.8346 9.16667 17.168 7.5 14.5013 7.5Z"
            fill="currentColor"
          />
          <path
            d="M11.125 2.29199C11.125 1.95033 10.8417 1.66699 10.5 1.66699C10.1583 1.66699 9.875 1.95033 9.875 2.29199V7.50033H11.125V2.29199Z"
            fill="currentColor"
          />
        </g>
        <defs>
          <clipPath id="clip0_9161_90539">
            <rect
              width="20"
              height="20"
              fill="currentColor"
              transform="translate(0.5)"
            />
          </clipPath>
        </defs>
      </svg>
    </SvgIcon>
  );
};

export default ImportFileIcon;
