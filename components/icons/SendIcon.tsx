"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const SendIcon = (props: IconProps) => {
  const {
    width = "24px",
    height = "24px",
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
        width="24"
        height="23"
        viewBox="0 0 24 23"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.5331 7.01428L8.6396 1.56752C1.3221 -2.09759 -1.68125 0.905765 1.98386 8.22326L3.09103 10.4376C3.40918 11.0866 3.40918 11.8375 3.09103 12.4865L1.98386 14.6881C-1.68125 22.0056 1.30938 25.009 8.6396 21.3438L19.5331 15.8971C24.4199 13.4537 24.4199 9.45769 19.5331 7.01428ZM15.4226 12.4101H8.55051C8.02875 12.4101 7.59606 11.9775 7.59606 11.4557C7.59606 10.9339 8.02875 10.5012 8.55051 10.5012H15.4226C15.9444 10.5012 16.3771 10.9339 16.3771 11.4557C16.3771 11.9775 15.9444 12.4101 15.4226 12.4101Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default SendIcon;
