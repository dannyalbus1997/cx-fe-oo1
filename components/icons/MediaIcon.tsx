"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const MediaIcon = (props: IconProps) => {
  const {
    width = "22px",
    height = "22px",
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
        height="25"
        viewBox="0 0 24 25"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M22.0187 17.5214L18.8887 10.2014C18.3187 8.86144 17.4687 8.10144 16.4987 8.05144C15.5387 8.00144 14.6087 8.67144 13.8987 9.95144L11.9987 13.3614C11.5987 14.0814 11.0287 14.5114 10.4087 14.5614C9.77867 14.6214 9.14867 14.2914 8.63867 13.6414L8.41867 13.3614C7.70867 12.4714 6.82867 12.0414 5.92867 12.1314C5.02867 12.2214 4.25867 12.8414 3.74867 13.8514L2.01867 17.3014C1.39867 18.5514 1.45867 20.0014 2.18867 21.1814C2.91867 22.3614 4.18867 23.0714 5.57867 23.0714H18.3387C19.6787 23.0714 20.9287 22.4014 21.6687 21.2814C22.4287 20.1614 22.5487 18.7514 22.0187 17.5214Z"
          fill="currentColor"
        />
        <path
          d="M6.96984 9.08129C8.83657 9.08129 10.3498 7.56801 10.3498 5.70129C10.3498 3.83457 8.83657 2.32129 6.96984 2.32129C5.10312 2.32129 3.58984 3.83457 3.58984 5.70129C3.58984 7.56801 5.10312 9.08129 6.96984 9.08129Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default MediaIcon;
