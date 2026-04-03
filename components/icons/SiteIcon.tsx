"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const SiteIcon = (props: IconProps) => {
  const {
    width = "22px",
    height = "22px",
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
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18.1779 7.97547L14.0254 3.82297C13.1546 2.95214 11.9538 2.48464 10.7254 2.54881L6.14209 2.76881C4.30876 2.85131 2.85126 4.30881 2.75959 6.13297L2.53959 10.7163C2.48459 11.9446 2.94292 13.1455 3.81376 14.0163L7.96626 18.1688C9.67126 19.8738 12.4396 19.8738 14.1538 18.1688L18.1779 14.1446C19.8921 12.4488 19.8921 9.68047 18.1779 7.97547ZM8.70876 11.3488C7.25126 11.3488 6.06876 10.1663 6.06876 8.70881C6.06876 7.25131 7.25126 6.06881 8.70876 6.06881C10.1663 6.06881 11.3488 7.25131 11.3488 8.70881C11.3488 10.1663 10.1663 11.3488 8.70876 11.3488Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default SiteIcon;
