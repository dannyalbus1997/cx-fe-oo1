"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const ImageIcon = (props: IconProps) => {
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
        width="24px"
        height="24px"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M36.7 28.0299L31.4833 15.8299C30.5333 13.5965 29.1167 12.3299 27.5 12.2465C25.9 12.1632 24.35 13.2799 23.1667 15.4132L20 21.0965C19.3333 22.2965 18.3833 23.0132 17.35 23.0965C16.3 23.1965 15.25 22.6465 14.4 21.5632L14.0333 21.0965C12.85 19.6132 11.3833 18.8965 9.88332 19.0465C8.38332 19.1965 7.09999 20.2299 6.24999 21.9132L3.36665 27.6632C2.33332 29.7465 2.43332 32.1632 3.64999 34.1299C4.86665 36.0965 6.98332 37.2799 9.29999 37.2799H30.5667C32.8 37.2799 34.8833 36.1632 36.1167 34.2965C37.3833 32.4299 37.5833 30.0799 36.7 28.0299Z"
          fill="currentColor"
        ></path>
        <path
          d="M11.6166 13.9698C14.7278 13.9698 17.2499 11.4477 17.2499 8.33646C17.2499 5.22525 14.7278 2.70312 11.6166 2.70312C8.50541 2.70312 5.98328 5.22525 5.98328 8.33646C5.98328 11.4477 8.50541 13.9698 11.6166 13.9698Z"
          fill="currentColor"
        ></path>
      </svg>
    </SvgIcon>
  );
};

export default ImageIcon;
