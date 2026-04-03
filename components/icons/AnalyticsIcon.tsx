"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const AnalyticsIcon = (props: IconProps) => {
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
          d="M21.6702 6.94942C21.0302 4.77942 19.2202 2.96942 17.0502 2.32942C15.4002 1.84942 14.2602 1.88942 13.4702 2.47942C12.5202 3.18942 12.4102 4.46942 12.4102 5.37942V7.86942C12.4102 10.3294 13.5302 11.5794 15.7302 11.5794H18.6002C19.5002 11.5794 20.7902 11.4694 21.5002 10.5194C22.1102 9.73942 22.1602 8.59942 21.6702 6.94942Z"
          fill="currentColor"
        />
        <path
          d="M18.9114 13.3611C18.6514 13.0611 18.2714 12.8911 17.8814 12.8911H14.3014C12.5414 12.8911 11.1114 11.4611 11.1114 9.70113V6.12113C11.1114 5.73113 10.9414 5.35113 10.6414 5.09113C10.3514 4.83113 9.95136 4.71113 9.57136 4.76113C7.22136 5.06113 5.06136 6.35113 3.65136 8.29113C2.23136 10.2411 1.71136 12.6211 2.16136 15.0011C2.81136 18.4411 5.56136 21.1911 9.01136 21.8411C9.56136 21.9511 10.1114 22.0011 10.6614 22.0011C12.4714 22.0011 14.2214 21.4411 15.7114 20.3511C17.6514 18.9411 18.9414 16.7811 19.2414 14.4311C19.2914 14.0411 19.1714 13.6511 18.9114 13.3611Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default AnalyticsIcon;
