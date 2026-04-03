"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const EqualIcon = (props: IconProps) => {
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
        <rect
          x="1.88281"
          y="17.0791"
          width="27.5"
          height="9.98595"
          rx="1"
          fill="currentColor"
        />
        <rect
          x="1.88281"
          y="2.6543"
          width="27.5"
          height="9.98595"
          rx="1"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default EqualIcon;
