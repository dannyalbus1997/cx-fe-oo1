"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const EyeIcon = (props: IconProps) => {
  const {
    width = "20px",
    height = "17px",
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
        width="21"
        height="17"
        viewBox="0 0 21 17"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M10.5 4.5C8.2881 4.5 6.5 6.2881 6.5 8.5C6.5 10.7119 8.2881 12.5 10.5 12.5C12.7119 12.5 14.5 10.7119 14.5 8.5C14.5 6.2881 12.7119 4.5 10.5 4.5ZM7.5 8.5C7.5 6.84039 8.84039 5.5 10.5 5.5C12.1596 5.5 13.5 6.84039 13.5 8.5C13.5 10.1596 12.1596 11.5 10.5 11.5C8.84039 11.5 7.5 10.1596 7.5 8.5Z"
          fill="black"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M20.8073 7.3917C17.2678 -2.4639 3.73217 -2.4639 0.192677 7.3917C-0.0642257 8.10703 -0.0642254 8.89297 0.192677 9.6083C3.73217 19.4639 17.2678 19.4639 20.8073 9.6083C21.0642 8.89297 21.0642 8.10703 20.8073 7.3917ZM1.13382 7.72969C4.35632 -1.24323 16.6437 -1.24323 19.8662 7.72969C20.0446 8.22653 20.0446 8.77347 19.8662 9.2703C16.6437 18.2432 4.35632 18.2432 1.13382 9.2703C0.955392 8.77347 0.955392 8.22653 1.13382 7.72969Z"
          fill="black"
        />
      </svg>
    </SvgIcon>
  );
};

export default EyeIcon;
