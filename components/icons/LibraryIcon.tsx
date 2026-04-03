"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const LibraryIcon = (props: IconProps) => {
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
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16.6168 1H7.39419C3.38819 1 1 3.387 1 7.391V16.598C1 20.613 3.38819 23 7.39419 23H16.6058C20.6118 23 23 20.613 23 16.609V7.391C23.011 3.387 20.6228 1 16.6168 1ZM11.4552 17.775C11.4552 18.171 11.059 18.435 10.6958 18.281C9.36417 17.709 7.6253 17.181 6.4147 17.027L6.20559 17.005C5.53426 16.917 4.98398 16.29 4.98398 15.608V7.138C4.98398 6.291 5.66633 5.664 6.50274 5.73C7.87843 5.84 9.91444 6.5 11.1911 7.226C11.3672 7.325 11.4552 7.512 11.4552 7.699V17.775ZM19.027 15.597C19.027 16.279 18.4767 16.906 17.8054 16.994L17.5743 17.016C16.3747 17.181 14.6468 17.698 13.3151 18.259C12.952 18.413 12.5558 18.149 12.5558 17.753V7.688C12.5558 7.49 12.6548 7.303 12.8309 7.204C14.1075 6.489 16.0995 5.851 17.4532 5.73H17.4972C18.3446 5.73 19.027 6.412 19.027 7.259V15.597Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default LibraryIcon;
