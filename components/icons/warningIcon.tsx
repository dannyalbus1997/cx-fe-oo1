"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const WarningIcon = (props: IconProps) => {
  const {
    width = "24px",
    height = "24px",
    sx = {},
    fill = "info.500",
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
          d="M10.75 16.25C10.75 15.6977 11.1977 15.25 11.75 15.25C12.3023 15.25 12.7501 15.6977 12.7501 16.25C12.7501 16.8023 12.3024 17.25 11.7501 17.25C11.1978 17.25 10.75 16.8023 10.75 16.25Z"
          fill="currentColor"
        />
        <path
          d="M11 6.75L11 12.75C11 13.1642 11.3358 13.5 11.75 13.5C12.1642 13.5 12.5 13.1642 12.5 12.75L12.5 6.75C12.5 6.33579 12.1642 6 11.75 6C11.3358 6 11 6.33579 11 6.75Z"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0 11.75C0 5.26065 5.26065 0 11.75 0C18.2393 0 23.5 5.26065 23.5 11.75C23.5 18.2393 18.2393 23.5 11.75 23.5C5.26065 23.5 0 18.2393 0 11.75ZM11.75 1.5C6.08908 1.5 1.5 6.08908 1.5 11.75C1.5 17.4109 6.08908 22 11.75 22C17.4109 22 22 17.4109 22 11.75C22 6.08908 17.4109 1.5 11.75 1.5Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default WarningIcon;
