"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const EditIcon = (props: IconProps) => {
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
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.5 13.15H13.33C11.55 13.15 10.1 11.71 10.1 9.92V7.75C10.1 7.34 9.77 7 9.35 7H6.18C3.87 7 2 8.5 2 11.18V17.82C2 20.5 3.87 22 6.18 22H12.07C14.38 22 16.25 20.5 16.25 17.82V13.9C16.25 13.48 15.91 13.15 15.5 13.15Z"
          fill="currentColor"
        />
        <path
          d="M17.8178 2H15.8478H14.7578H11.9278C9.66781 2 7.83781 3.44 7.75781 6.01C7.81781 6.01 7.86781 6 7.92781 6H10.7578H11.8478H13.8178C16.1278 6 17.9978 7.5 17.9978 10.18V12.15V14.86V16.83C17.9978 16.89 17.9878 16.94 17.9878 16.99C20.2178 16.92 21.9978 15.44 21.9978 12.83V10.86V8.15V6.18C21.9978 3.5 20.1278 2 17.8178 2Z"
          fill="currentColor"
        />
        <path
          d="M11.9806 7.1478C11.6706 6.8378 11.1406 7.0478 11.1406 7.4778V10.0978C11.1406 11.1978 12.0706 12.0978 13.2106 12.0978C13.9206 12.1078 14.9106 12.1078 15.7606 12.1078C16.1906 12.1078 16.4106 11.6078 16.1106 11.3078C15.0206 10.2178 13.0806 8.2678 11.9806 7.1478Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default EditIcon;
