"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const AddItemIcon = (props: IconProps) => {
  const {
    width = "30px",
    height = "30px",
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
        width="31"
        height="30"
        viewBox="0 0 31 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17.4203 6.7875V8.4625C14.1453 8.725 12.2828 10.825 12.2828 14.2875V20H7.42031C4.55781 20 3.13281 18.575 3.13281 15.7125V6.7875C3.13281 3.925 4.55781 2.5 7.42031 2.5H13.1328C15.9953 2.5 17.4203 3.925 17.4203 6.7875Z"
          fill="currentColor"
        />
        <path
          d="M23.8438 10H18.1313C15.2688 10 13.8438 11.425 13.8438 14.2875V23.2125C13.8438 26.075 15.2688 27.5 18.1313 27.5H23.8438C26.7063 27.5 28.1313 26.075 28.1313 23.2125V14.2875C28.1313 11.425 26.7063 10 23.8438 10ZM23.2937 19.6875H22.1938V20.7875C22.1938 21.3 21.7688 21.725 21.2563 21.725C20.7438 21.725 20.3188 21.3 20.3188 20.7875V19.6875H19.2188C18.7063 19.6875 18.2812 19.2625 18.2812 18.75C18.2812 18.2375 18.7063 17.8125 19.2188 17.8125H20.3188V16.7125C20.3188 16.2 20.7438 15.775 21.2563 15.775C21.7688 15.775 22.1938 16.2 22.1938 16.7125V17.8125H23.2937C23.8062 17.8125 24.2312 18.2375 24.2312 18.75C24.2312 19.2625 23.8062 19.6875 23.2937 19.6875Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default AddItemIcon;
