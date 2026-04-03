"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const NoteIcon = (props: IconProps) => {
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
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11.2929 16.7999C11.0763 16.8916 10.8429 16.9749 10.5929 17.0583L9.27626 17.4916C5.96793 18.5583 4.22626 17.6666 3.15126 14.3583L2.08459 11.0666C1.01793 7.75827 1.90126 6.00827 5.20959 4.9416L6.49293 4.5166C6.33459 4.9166 6.20126 5.37494 6.07626 5.8916L5.25959 9.38327C4.34293 13.3083 5.68459 15.4749 9.60959 16.4083L11.0096 16.7416C11.1013 16.7666 11.2013 16.7833 11.2929 16.7999Z"
          fill="currentColor"
        />
        <path
          d="M14.3098 2.67493L12.9181 2.34993C10.1348 1.69159 8.47645 2.23326 7.50145 4.24993C7.25145 4.75826 7.05145 5.37493 6.88479 6.08326L6.06812 9.57493C5.25145 13.0583 6.32645 14.7749 9.80145 15.5999L11.2015 15.9333C11.6848 16.0499 12.1348 16.1249 12.5515 16.1583C15.1515 16.4083 16.5348 15.1916 17.2348 12.1833L18.0515 8.69992C18.8681 5.21659 17.8015 3.49159 14.3098 2.67493Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default NoteIcon;
