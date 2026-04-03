"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const UploadFolderIcon = (props: IconProps) => {
  const {
    width = "3rem",
    height = "3rem",
    sx = {},
    fill = "primary.lighter",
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
        width="41"
        height="41"
        viewBox="0 0 41 41"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M30.2498 13.1665C30.9169 12.4993 30.9169 11.4177 30.2498 10.7505L21.7081 2.20886C21.3878 1.88848 20.9532 1.7085 20.5002 1.7085C20.0471 1.7085 19.6126 1.88848 19.2922 2.20886L10.7505 10.7505C10.0834 11.4177 10.0834 12.4993 10.7505 13.1665C11.4177 13.8336 12.4993 13.8336 13.1665 13.1665L18.7918 7.54111L18.7918 25.6252C18.7918 26.5686 19.5567 27.3335 20.5002 27.3335C21.4436 27.3335 22.2085 26.5686 22.2085 25.6252V7.54111L27.8339 13.1665C28.501 13.8336 29.5827 13.8336 30.2498 13.1665Z"
          fill="currentColor"
        />
        <path
          d="M37.5835 18.7918C38.527 18.7918 39.2918 19.5567 39.2918 20.5002C39.2918 30.8785 30.8785 39.2918 20.5002 39.2918C10.1218 39.2918 1.7085 30.8785 1.7085 20.5002C1.7085 19.5567 2.47334 18.7918 3.41683 18.7918C4.36031 18.7918 5.12516 19.5567 5.12516 20.5002C5.12516 28.9915 12.0088 35.8752 20.5002 35.8752C28.9915 35.8752 35.8752 28.9915 35.8752 20.5002C35.8752 19.5567 36.64 18.7918 37.5835 18.7918Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default UploadFolderIcon;
