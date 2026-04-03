"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const VideoPreviewIcon = (props: IconProps) => {
  const {
    width = "40px",
    height = "40px",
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
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10.792 1.33398H5.20536C2.7787 1.33398 1.33203 2.78065 1.33203 5.20732V10.7873C1.33203 13.2207 2.7787 14.6673 5.20536 14.6673H10.7854C13.212 14.6673 14.6587 13.2207 14.6587 10.794V5.20732C14.6654 2.78065 13.2187 1.33398 10.792 1.33398ZM9.77203 9.15398L8.9187 9.64732L8.06536 10.1407C6.96536 10.774 6.06536 10.254 6.06536 8.98732V8.00065V7.01398C6.06536 5.74065 6.96536 5.22732 8.06536 5.86065L8.9187 6.35398L9.77203 6.84732C10.872 7.48065 10.872 8.52065 9.77203 9.15398Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default VideoPreviewIcon;
