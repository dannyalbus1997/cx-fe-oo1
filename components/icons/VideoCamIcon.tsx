"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const VideoCamIcon = (props: IconProps) => {
  const {
    width = "72px",
    height = "72px",
    sx = {},
    fill = "success.main",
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
        width="14"
        height="12"
        viewBox="0 0 14 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.1 2.11335C12.8267 1.96669 12.2533 1.81335 11.4733 2.36002L10.4933 3.05335C10.42 0.98002 9.52 0.166687 7.33333 0.166687H3.33333C1.05333 0.166687 0.166667 1.05335 0.166667 3.33335V8.66669C0.166667 10.2 1 11.8334 3.33333 11.8334H7.33333C9.52 11.8334 10.42 11.02 10.4933 8.94669L11.4733 9.64002C11.8867 9.93335 12.2467 10.0267 12.5333 10.0267C12.78 10.0267 12.9733 9.95335 13.1 9.88669C13.3733 9.74669 13.8333 9.36669 13.8333 8.41335V3.58669C13.8333 2.63335 13.3733 2.25335 13.1 2.11335ZM6.33333 5.58669C5.64667 5.58669 5.08 5.02669 5.08 4.33335C5.08 3.64002 5.64667 3.08002 6.33333 3.08002C7.02 3.08002 7.58667 3.64002 7.58667 4.33335C7.58667 5.02669 7.02 5.58669 6.33333 5.58669Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default VideoCamIcon;
