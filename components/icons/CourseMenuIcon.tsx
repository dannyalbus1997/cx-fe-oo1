"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const CourseMenuIcon = (props: IconProps) => {
  const {
    width = "12px",
    height = "8px",
    sx = {},
    fill = "grey.400",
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
        xmlns="http://www.w3.org/2000/svg"
        width="12"
        height="8"
        viewBox="0 0 12 8"
        fill="none"
      >
        <path
          d="M0.666667 4.66732C1.03486 4.66732 1.33333 4.36884 1.33333 4.00065C1.33333 3.63246 1.03486 3.33398 0.666667 3.33398C0.298477 3.33398 0 3.63246 0 4.00065C0 4.36884 0.298477 4.66732 0.666667 4.66732Z"
          fill="currentColor"
        />
        <path
          d="M11.3727 3.33398H3.29268C2.94658 3.33398 2.66602 3.61455 2.66602 3.96065V4.04065C2.66602 4.38675 2.94658 4.66732 3.29268 4.66732H11.3727C11.7188 4.66732 11.9993 4.38675 11.9993 4.04065V3.96065C11.9993 3.61455 11.7188 3.33398 11.3727 3.33398Z"
          fill="currentColor"
        />
        <path
          d="M11.3733 6.66602H0.626667C0.280568 6.66602 0 6.94658 0 7.29268V7.37268C0 7.71878 0.280568 7.99935 0.626667 7.99935H11.3733C11.7194 7.99935 12 7.71878 12 7.37268V7.29268C12 6.94658 11.7194 6.66602 11.3733 6.66602Z"
          fill="currentColor"
        />
        <path
          d="M11.3733 0H0.626667C0.280568 0 0 0.280568 0 0.626667V0.706667C0 1.05277 0.280568 1.33333 0.626667 1.33333H11.3733C11.7194 1.33333 12 1.05277 12 0.706667V0.626667C12 0.280568 11.7194 0 11.3733 0Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default CourseMenuIcon;
