"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const AddSquareIcon = (props: IconProps) => {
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
          d="M13.4891 1.66797H6.50573C3.4724 1.66797 1.66406 3.4763 1.66406 6.50964V13.4846C1.66406 16.5263 3.4724 18.3346 6.50573 18.3346H13.4807C16.5141 18.3346 18.3224 16.5263 18.3224 13.493V6.50964C18.3307 3.4763 16.5224 1.66797 13.4891 1.66797ZM13.3307 10.6263H10.6224V13.3346C10.6224 13.6763 10.3391 13.9596 9.9974 13.9596C9.65573 13.9596 9.3724 13.6763 9.3724 13.3346V10.6263H6.66406C6.3224 10.6263 6.03906 10.343 6.03906 10.0013C6.03906 9.65964 6.3224 9.3763 6.66406 9.3763H9.3724V6.66797C9.3724 6.3263 9.65573 6.04297 9.9974 6.04297C10.3391 6.04297 10.6224 6.3263 10.6224 6.66797V9.3763H13.3307C13.6724 9.3763 13.9557 9.65964 13.9557 10.0013C13.9557 10.343 13.6724 10.6263 13.3307 10.6263Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default AddSquareIcon;
