"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const BrushIcon = (props: IconProps) => {
  const {
    width = "20px",
    height = "20px",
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
        <g clipPath="url(#clip0_13831_58103)">
          <path
            d="M13.8751 3.99199H13.6418C13.5585 3.33366 13.3168 2.80866 12.9335 2.41699C12.4335 1.91699 11.7085 1.66699 10.7751 1.66699H6.12513C4.25013 1.66699 3.2168 2.70033 3.2168 4.57533C3.2168 5.50866 3.4668 6.23366 3.9668 6.73366C4.4668 7.23366 5.1918 7.48366 6.12513 7.48366H10.7751C12.4418 7.48366 13.4418 6.65866 13.6418 5.15866H13.8751C15.6168 5.15866 15.6168 5.39199 15.6168 6.90033V8.45033C15.6168 9.95866 15.6168 10.192 13.8751 10.192H10.7751C8.28346 10.192 7.92513 11.3753 7.87513 12.5253C7.12513 12.5753 6.3168 12.9253 6.3168 14.2587V16.5837C6.3168 18.0253 7.2668 18.3253 8.05846 18.3253H8.83346C9.62513 18.3253 10.5751 18.0253 10.5751 16.5837V14.2587C10.5751 12.942 9.78346 12.5753 9.03346 12.5253C9.07513 11.6837 9.3168 11.3503 10.7668 11.3503H13.8668C16.5751 11.3503 16.7751 10.2503 16.7751 8.44199V6.90033C16.7835 5.09199 16.5835 3.99199 13.8751 3.99199Z"
            fill="currentColor"
          />
        </g>
        <defs>
          <clipPath id="clip0_13831_58103">
            <rect width="20" height="20" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </SvgIcon>
  );
};

export default BrushIcon;
