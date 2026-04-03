"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const TimmerIcon = (props: IconProps) => {
  const {
    width = "24px",
    height = "24px",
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
        width={width}
        height={height}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.9969 7.75C12.0302 7.75 5.54688 14.2333 5.54688 22.2C5.54688 30.1667 12.0302 36.6667 19.9969 36.6667C27.9635 36.6667 34.4469 30.1833 34.4469 22.2167C34.4469 14.25 27.9635 7.75 19.9969 7.75ZM21.2469 21.6667C21.2469 22.35 20.6802 22.9167 19.9969 22.9167C19.3135 22.9167 18.7469 22.35 18.7469 21.6667V13.3333C18.7469 12.65 19.3135 12.0833 19.9969 12.0833C20.6802 12.0833 21.2469 12.65 21.2469 13.3333V21.6667Z"
          fill="currentColor"
        />
        <path
          d="M24.8177 5.75065H15.1844C14.5177 5.75065 13.9844 5.21732 13.9844 4.55065C13.9844 3.88398 14.5177 3.33398 15.1844 3.33398H24.8177C25.4844 3.33398 26.0177 3.86732 26.0177 4.53398C26.0177 5.20065 25.4844 5.75065 24.8177 5.75065Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default TimmerIcon;
