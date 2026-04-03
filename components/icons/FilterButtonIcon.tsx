"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const FilterButtonIcon = (props: IconProps) => {
  const {
    width = "20px",
    height = "20px",
    sx = {},
    fill = "grayScale.900",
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
        width="17"
        height="14"
        viewBox="0 0 17 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0 2.8125C0 1.2592 1.2592 0 2.8125 0C4.3658 0 5.625 1.2592 5.625 2.8125C5.625 4.3658 4.3658 5.625 2.8125 5.625C1.2592 5.625 0 4.3658 0 2.8125ZM2.8125 1.125C1.88052 1.125 1.125 1.88052 1.125 2.8125C1.125 3.74448 1.88052 4.5 2.8125 4.5C3.74448 4.5 4.5 3.74448 4.5 2.8125C4.5 1.88052 3.74448 1.125 2.8125 1.125Z"
          fill="currentColor"
        />
        <path
          d="M8.8125 3.375C8.50184 3.375 8.25 3.12316 8.25 2.8125C8.25 2.50184 8.50184 2.25 8.8125 2.25H15.5625C15.8732 2.25 16.125 2.50184 16.125 2.8125C16.125 3.12316 15.8732 3.375 15.5625 3.375H8.8125Z"
          fill="currentColor"
        />
        <path
          d="M7.3125 11.625C7.62316 11.625 7.875 11.3732 7.875 11.0625C7.875 10.7518 7.62316 10.5 7.3125 10.5H0.5625C0.25184 10.5 0 10.7518 0 11.0625C0 11.3732 0.25184 11.625 0.5625 11.625H7.3125Z"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.3125 8.25C11.7592 8.25 10.5 9.5092 10.5 11.0625C10.5 12.6158 11.7592 13.875 13.3125 13.875C14.8658 13.875 16.125 12.6158 16.125 11.0625C16.125 9.5092 14.8658 8.25 13.3125 8.25ZM11.625 11.0625C11.625 10.1305 12.3805 9.375 13.3125 9.375C14.2445 9.375 15 10.1305 15 11.0625C15 11.9945 14.2445 12.75 13.3125 12.75C12.3805 12.75 11.625 11.9945 11.625 11.0625Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default FilterButtonIcon;
