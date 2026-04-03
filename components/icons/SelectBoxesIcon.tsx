"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const SelectBoxesIcon = (props: IconProps) => {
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
          d="M9.79399 0.333313H4.20732C1.78065 0.333313 0.333984 1.77998 0.333984 4.20665V9.78665C0.333984 12.22 1.78065 13.6666 4.20732 13.6666H9.78732C12.214 13.6666 13.6607 12.22 13.6607 9.79331V4.20665C13.6673 1.77998 12.2207 0.333313 9.79399 0.333313ZM10.1873 5.46665L6.40732 9.24665C6.31398 9.33998 6.18732 9.39331 6.05398 9.39331C5.92065 9.39331 5.79398 9.33998 5.70065 9.24665L3.81398 7.35998C3.62065 7.16665 3.62065 6.84665 3.81398 6.65331C4.00732 6.45998 4.32732 6.45998 4.52065 6.65331L6.05398 8.18665L9.48065 4.75998C9.67398 4.56665 9.99399 4.56665 10.1873 4.75998C10.3807 4.95331 10.3807 5.26665 10.1873 5.46665Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default SelectBoxesIcon;
