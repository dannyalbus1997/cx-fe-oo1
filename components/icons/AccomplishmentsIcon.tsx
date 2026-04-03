"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const AccomplishmentsIcon = (props: IconProps) => {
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
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_11719_367827)">
          <path
            d="M337.903 358.822L361.316 320.83L403.568 306.42L408.249 262.043L440.038 230.748L424.924 188.742L440.038 146.735L408.25 115.44L403.569 71.064L361.317 56.654L337.904 18.661L293.619 24.008L256 0L218.381 24.01L174.097 18.663L150.684 56.655L108.432 71.065L103.751 115.441L71.962 146.736L87.076 188.743L71.962 230.75L103.75 262.044L108.431 306.421L150.683 320.831L174.096 358.823L218.381 353.477L256 377.486L293.619 353.477L337.903 358.822ZM126.571 188.743C126.571 117.376 184.633 59.314 256 59.314C327.367 59.314 385.429 117.376 385.429 188.743C385.429 260.11 327.367 318.172 256 318.172C184.633 318.172 126.571 260.11 126.571 188.743Z"
            fill="currentColor"
          />
          <path
            d="M256 89.332C201.185 89.332 156.59 133.927 156.59 188.742C156.59 243.557 201.185 288.152 256 288.152C310.815 288.152 355.41 243.557 355.41 188.742C355.41 133.927 310.815 89.332 256 89.332Z"
            fill="currentColor"
          />
          <path
            d="M211.299 384.568L158.619 390.928L130.786 345.761L121.324 342.535L80.511 470.101L153.986 466.06L211.471 512L245.299 406.268L211.299 384.568Z"
            fill="currentColor"
          />
          <path
            d="M381.214 345.762L353.38 390.928L300.701 384.568L266.701 406.268L300.529 512L358.014 466.06L431.489 470.101L390.676 342.535L381.214 345.762Z"
            fill="currentColor"
          />
        </g>
        <defs>
          <clipPath id="clip0_11719_367827">
            <rect width="512" height="512" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </SvgIcon>
  );
};

export default AccomplishmentsIcon;
