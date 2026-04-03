"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const ChatIcon = (props: IconProps) => {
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
          d="M22.0009 12.6573C22.0009 14.9109 20.8209 16.9086 19.0009 18.1683L17.6609 21.0714C17.3509 21.7308 16.4509 21.8587 15.9809 21.2978L14.5009 19.546C12.6409 19.546 10.9309 18.9261 9.63086 17.8927L10.2309 17.194C14.8509 16.8496 18.5009 13.2478 18.5009 8.85863C18.5009 8.1107 18.3909 7.37262 18.1909 6.66406C20.4609 7.84499 22.0009 10.0888 22.0009 12.6573Z"
          fill="currentColor"
        />
        <path
          d="M16.3 5.97407C15.13 3.61221 12.52 1.96875 9.5 1.96875C5.36 1.96875 2 5.04901 2 8.85751C2 11.1111 3.18 13.1089 5 14.3685L6.34 17.2716C6.65 17.931 7.55 18.0491 8.02 17.498L8.57 16.8485L9.5 15.7463C13.64 15.7463 17 12.666 17 8.85751C17 7.8242 16.75 6.84993 16.3 5.97407ZM12 9.59559H7C6.59 9.59559 6.25 9.261 6.25 8.85751C6.25 8.45403 6.59 8.11943 7 8.11943H12C12.41 8.11943 12.75 8.45403 12.75 8.85751C12.75 9.261 12.41 9.59559 12 9.59559Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default ChatIcon;
