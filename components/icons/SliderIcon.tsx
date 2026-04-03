"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const SliderIcon = (props: IconProps) => {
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
          d="M22 15.7012V9.70117C22 8.04117 20.66 6.70117 19 6.70117H5C3.34 6.70117 2 8.04117 2 9.70117V15.7012C2 17.3612 3.34 18.7012 5 18.7012H19C20.66 18.7012 22 17.3612 22 15.7012Z"
          fill="currentColor"
        />
        <path
          d="M5.92923 20.2012H18.0692C18.3892 20.2012 18.6192 20.4912 18.5592 20.8012C18.2892 22.2812 17.4192 22.7012 15.3292 22.7012H8.66923C6.56923 22.7012 5.70923 22.2812 5.43923 20.8012C5.37923 20.4912 5.60923 20.2012 5.92923 20.2012Z"
          fill="currentColor"
        />
        <path
          d="M8.66923 2.70117H15.3292C17.4292 2.70117 18.2892 3.12117 18.5592 4.60117C18.6192 4.91117 18.3792 5.20117 18.0692 5.20117H5.92923C5.60923 5.20117 5.37923 4.91117 5.43923 4.60117C5.70923 3.12117 6.56923 2.70117 8.66923 2.70117Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default SliderIcon;
