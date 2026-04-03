"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const AddSiteIcon = (props: IconProps) => {
  const {
    width = "20px",
    height = "20px",
    sx = {},
    fill = "info.main",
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
        width={width}
        height={height}
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16.1696 8.77498C16.603 8.69164 16.903 9.18331 16.6363 9.53331L10.8446 16.9083C10.5529 17.2833 9.95294 17.0416 10.0029 16.575L10.5863 10.2416C10.603 10.0333 10.7613 9.85831 10.9696 9.81664L16.1696 8.77498Z"
          fill="currentColor"
        />
        <path
          d="M18.033 6.40866C18.2164 6.60866 18.1163 6.93366 17.858 6.992L10.8247 8.40033C10.3663 8.49199 10.0663 7.93366 10.3997 7.60033L14.583 3.41699C14.7747 3.22533 15.083 3.23366 15.2663 3.42533L18.033 6.40866Z"
          fill="currentColor"
        />
        <path
          d="M12.2412 2.65985C12.6329 2.70985 12.7912 3.18485 12.5162 3.46818L9.54956 6.43485C9.37456 6.60985 9.0912 6.61818 8.89953 6.45152L4.44956 2.49318C4.09956 2.18485 4.36619 1.60985 4.82452 1.66818L12.2412 2.65985Z"
          fill="currentColor"
        />
        <path
          d="M8.93556 8.3934C9.16056 8.5934 9.26889 8.88507 9.25223 9.17674L8.53557 17.8934C8.49391 18.3934 7.80226 18.4934 7.61893 18.0267L1.91056 3.30174C1.72723 2.83507 2.29393 2.4434 2.66893 2.77674L8.93556 8.3934Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default AddSiteIcon;
