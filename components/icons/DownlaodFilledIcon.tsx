"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const DownloadFilledIcon = (props: IconProps) => {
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
        width="24"
        height="24"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_13700_58232)">
          <path
            d="M9.9974 1.66602C5.3974 1.66602 1.66406 5.39935 1.66406 9.99935C1.66406 14.5993 5.3974 18.3327 9.9974 18.3327C14.5974 18.3327 18.3307 14.5993 18.3307 9.99935C18.3307 5.39935 14.5974 1.66602 9.9974 1.66602ZM12.9391 10.8577L10.4391 13.3577C10.3141 13.4827 10.1557 13.541 9.9974 13.541C9.83906 13.541 9.68073 13.4827 9.55573 13.3577L7.05573 10.8577C6.81406 10.616 6.81406 10.216 7.05573 9.97435C7.2974 9.73268 7.6974 9.73268 7.93906 9.97435L9.3724 11.4077V7.08268C9.3724 6.74102 9.65573 6.45768 9.9974 6.45768C10.3391 6.45768 10.6224 6.74102 10.6224 7.08268V11.4077L12.0557 9.97435C12.2974 9.73268 12.6974 9.73268 12.9391 9.97435C13.1807 10.216 13.1807 10.616 12.9391 10.8577Z"
            fill="currentColor"
          />
        </g>
        <defs>
          <clipPath id="clip0_13700_58232">
            <rect width="20" height="20" fill="currentColor" />
          </clipPath>
        </defs>
      </svg>
    </SvgIcon>
  );
};

export default DownloadFilledIcon;
