"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const SelectFieldIcon = (props: IconProps) => {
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
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.79399 0.333313H4.20732C1.78065 0.333313 0.333984 1.77998 0.333984 4.20665V9.78665C0.333984 12.22 1.78065 13.6666 4.20732 13.6666H9.78732C12.214 13.6666 13.6607 12.22 13.6607 9.79331V4.20665C13.6673 1.77998 12.2207 0.333313 9.79399 0.333313ZM10.334 10.5H3.66732C3.39398 10.5 3.16732 10.2733 3.16732 9.99998C3.16732 9.72665 3.39398 9.49998 3.66732 9.49998H10.334C10.6073 9.49998 10.834 9.72665 10.834 9.99998C10.834 10.2733 10.6073 10.5 10.334 10.5ZM10.334 7.49998H3.66732C3.39398 7.49998 3.16732 7.27331 3.16732 6.99998C3.16732 6.72665 3.39398 6.49998 3.66732 6.49998H10.334C10.6073 6.49998 10.834 6.72665 10.834 6.99998C10.834 7.27331 10.6073 7.49998 10.334 7.49998ZM10.334 4.49998H3.66732C3.39398 4.49998 3.16732 4.27331 3.16732 3.99998C3.16732 3.72665 3.39398 3.49998 3.66732 3.49998H10.334C10.6073 3.49998 10.834 3.72665 10.834 3.99998C10.834 4.27331 10.6073 4.49998 10.334 4.49998Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default SelectFieldIcon;
