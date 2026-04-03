"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const LinkUserIcon = (props: IconProps) => {
  const {
    width = "1.1rem",
    height = "1.1rem",
    sx = {},
    fill = "primary.main",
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
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6.04223 10.0013C6.04223 9.65964 6.32556 9.3763 6.66723 9.3763H9.16723V6.2513C9.16723 5.79297 8.79223 5.41797 8.3339 5.41797H6.47556C3.85056 5.41797 1.56723 7.56797 1.66723 10.1846C1.71723 11.3763 2.21723 12.4513 3.0089 13.243C3.84223 14.068 4.98389 14.5846 6.25056 14.5846H8.3339C8.79223 14.5846 9.16723 14.2096 9.16723 13.7513V10.6263H6.66723C6.32556 10.6263 6.04223 10.343 6.04223 10.0013Z"
          fill="currentColor"
        />
        <path
          d="M16.9904 6.75963C16.157 5.93464 15.0154 5.41797 13.7487 5.41797H11.6654C11.207 5.41797 10.832 5.79297 10.832 6.2513V9.3763H13.332C13.6737 9.3763 13.957 9.65964 13.957 10.0013C13.957 10.343 13.6737 10.6263 13.332 10.6263H10.832V13.7513C10.832 14.2096 11.207 14.5846 11.6654 14.5846H13.5237C16.1487 14.5846 18.432 12.4346 18.3237 9.81797C18.282 8.6263 17.7737 7.5513 16.9904 6.75963Z"
          fill="currentColor"
        />
        <path
          d="M10.8346 9.375H9.16797V10.625H10.8346V9.375Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default LinkUserIcon;
