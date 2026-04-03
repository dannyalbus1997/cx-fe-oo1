import React from "react";
import { SvgIcon, useTheme } from "@mui/material";

export const VideoIcon = (props: any) => {
  const {
    width = "40px",
    height = "40px",
    sx = {},
    fill = "grey.400",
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
          d="M17.625 5.14427C17.2833 4.96094 16.5666 4.76927 15.5916 5.4526L14.3666 6.31927C14.275 3.7276 13.15 2.71094 10.4166 2.71094H5.41665C2.56665 2.71094 1.45831 3.81927 1.45831 6.66927V13.3359C1.45831 15.2526 2.49998 17.2943 5.41665 17.2943H10.4166C13.15 17.2943 14.275 16.2776 14.3666 13.6859L15.5916 14.5526C16.1083 14.9193 16.5583 15.0359 16.9166 15.0359C17.225 15.0359 17.4666 14.9443 17.625 14.8609C17.9666 14.6859 18.5416 14.2109 18.5416 13.0193V6.98594C18.5416 5.79427 17.9666 5.31927 17.625 5.14427ZM9.16665 9.48594C8.30831 9.48594 7.59998 8.78594 7.59998 7.91927C7.59998 7.0526 8.30831 6.3526 9.16665 6.3526C10.025 6.3526 10.7333 7.0526 10.7333 7.91927C10.7333 8.78594 10.025 9.48594 9.16665 9.48594Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default VideoIcon;
