"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const ImportPreviewIcon = (props: IconProps) => {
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
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14.092 6.59961H8.45203V9.04628L9.4987 7.99961C9.69203 7.80628 10.012 7.80628 10.2054 7.99961C10.3987 8.19294 10.3987 8.51294 10.2054 8.70628L8.30536 10.5996C8.11203 10.7929 7.79203 10.7929 7.5987 10.5996L5.6987 8.70628C5.5987 8.60628 5.55203 8.47961 5.55203 8.35294C5.55203 8.22628 5.60536 8.09961 5.70537 7.99961C5.8987 7.80628 6.2187 7.80628 6.41203 7.99961L7.45203 9.03961V6.59961H1.90536C1.58536 6.59961 1.33203 6.85294 1.33203 7.17294C1.33203 11.0996 4.07203 13.8396 7.9987 13.8396C11.9254 13.8396 14.6654 11.0996 14.6654 7.17294C14.6654 6.85294 14.412 6.59961 14.092 6.59961Z"
          fill="currentColor"
        />
        <path
          d="M8.45313 2.66016C8.45313 2.38682 8.22646 2.16016 7.95313 2.16016C7.67979 2.16016 7.45312 2.38682 7.45312 2.66016V6.59349H8.45313V2.66016Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default ImportPreviewIcon;
