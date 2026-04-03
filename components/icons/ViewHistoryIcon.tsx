"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const ViewHistoryIcon = (props: IconProps) => {
  const {
    width = "3rem",
    height = "3rem",
    sx = {},
    fill = "primary.lighter",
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
        fill="currentColor"
        height={height}
        viewBox="0 0 512 512"
        width={width}
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="_x32_2_x2C__memories_x2C__time_x2C__emotion_x2C__memory_x2C__efficiency_x2C__clock">
          <g>
            <path d="m256 1c-56.658 0-110.485 18.371-154.71 52.269v-7.269c0-8.284-6.716-15-15-15s-15 6.716-15 15c0 .103.001 40.427.001 40.325.013 13.275 16.158 20.045 25.608 10.589 42.497-42.505 98.999-65.914 159.101-65.914 124.065 0 225 100.935 225 225s-100.935 225-225 225-225-100.935-225-225c0-34.525 7.608-67.642 22.613-98.428 3.63-7.447.535-16.427-6.911-20.056-7.447-3.634-16.427-.536-20.056 6.911-17.017 34.917-25.646 72.455-25.646 111.573 0 140.932 114.049 255 255 255 140.932 0 255-114.049 255-255 0-140.932-114.049-255-255-255z" />
            <path d="m256 436c99.252 0 180-80.748 180-180s-80.748-180-180-180-180 80.748-180 180 80.748 180 180 180zm-84.37-131.713 69.37-55.496v-82.791c0-8.284 6.716-15 15-15s15 6.716 15 15v90c0 4.557-2.071 8.866-5.63 11.713l-75 60c-6.449 5.162-15.893 4.146-21.083-2.343-5.175-6.469-4.126-15.908 2.343-21.083z" />
          </g>
        </g>
      </svg>
    </SvgIcon>
  );
};

export default ViewHistoryIcon;
