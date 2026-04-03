"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const TooltipIndecatorIcon = (props: IconProps) => {
  const {
    width = "72px",
    height = "72px",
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
        width="15"
        height="19"
        viewBox="0 0 15 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12.0302 17.227L14.2126 2.84656C14.2969 2.29138 13.9076 1.77568 13.3506 1.70457L1.1152 0.142515C0.521143 0.0666729 -0.00849605 0.526879 0.0498193 1.12292C0.666723 7.42826 6.701 14.1757 10.3793 17.7927C10.9526 18.3565 11.9096 18.0219 12.0302 17.227Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default TooltipIndecatorIcon;
