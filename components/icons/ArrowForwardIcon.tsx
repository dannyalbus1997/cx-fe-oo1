"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const ArrowForwardIcon = (props: IconProps) => {
  const {
    width = "16px",
    height = "16px",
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
          d="M7.81 2H16.19C19.83 2 22 4.17 22 7.81V16.18C22 19.83 19.83 22 16.19 22H7.82C4.18 22 2.01 19.83 2.01 16.19V7.81C2 4.17 4.17 2 7.81 2ZM6 12.75H16.19L13.18 15.76C12.89 16.05 12.89 16.53 13.18 16.82C13.33 16.97 13.52 17.04 13.71 17.04C13.9 17.04 14.09 16.97 14.24 16.82L18.53 12.53C18.67 12.39 18.75 12.2 18.75 12C18.75 11.8 18.67 11.61 18.53 11.47L14.24 7.18C13.95 6.89 13.47 6.89 13.18 7.18C12.89 7.47 12.89 7.95 13.18 8.24L16.19 11.25H6C5.59 11.25 5.25 11.59 5.25 12C5.25 12.41 5.59 12.75 6 12.75Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default ArrowForwardIcon;
