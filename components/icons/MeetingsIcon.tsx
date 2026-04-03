"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const MeetingsIcon = (props: IconProps) => {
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
        <path
          d="M256 64C269.255 64 280 53.2548 280 40C280 26.7452 269.255 16 256 16C242.745 16 232 26.7452 232 40C232 53.2548 242.745 64 256 64Z"
          fill="currentColor"
        />
        <path
          d="M208 112H304C304 85.4902 282.51 64 256 64C229.49 64 208 85.4902 208 112Z"
          fill="currentColor"
        />
        <path
          d="M384 128C397.255 128 408 117.255 408 104C408 90.7452 397.255 80 384 80C370.745 80 360 90.7452 360 104C360 117.255 370.745 128 384 128Z"
          fill="currentColor"
        />
        <path
          d="M336 176H432C432 149.49 410.51 128 384 128C357.49 128 336 149.49 336 176Z"
          fill="currentColor"
        />
        <path
          d="M384 384C397.255 384 408 373.255 408 360C408 346.745 397.255 336 384 336C370.745 336 360 346.745 360 360C360 373.255 370.745 384 384 384Z"
          fill="currentColor"
        />
        <path
          d="M336 432H432C432 405.49 410.51 384 384 384C357.49 384 336 405.49 336 432Z"
          fill="currentColor"
        />
        <path
          d="M256 448C269.255 448 280 437.255 280 424C280 410.745 269.255 400 256 400C242.745 400 232 410.745 232 424C232 437.255 242.745 448 256 448Z"
          fill="currentColor"
        />
        <path
          d="M208 496H304C304 469.49 282.51 448 256 448C229.49 448 208 469.49 208 496Z"
          fill="currentColor"
        />
        <path
          d="M448 256C461.255 256 472 245.255 472 232C472 218.745 461.255 208 448 208C434.745 208 424 218.745 424 232C424 245.255 434.745 256 448 256Z"
          fill="currentColor"
        />
        <path
          d="M448 256C421.49 256 400 277.49 400 304H496C496 277.49 474.51 256 448 256Z"
          fill="currentColor"
        />
        <path
          d="M128 128C101.49 128 80 149.49 80 176H176C176 149.49 154.51 128 128 128Z"
          fill="currentColor"
        />
        <path
          d="M128 384C141.255 384 152 373.255 152 360C152 346.745 141.255 336 128 336C114.745 336 104 346.745 104 360C104 373.255 114.745 384 128 384Z"
          fill="currentColor"
        />
        <path
          d="M80 432H176C176 405.49 154.51 384 128 384C101.49 384 80 405.49 80 432Z"
          fill="currentColor"
        />
        <path
          d="M64 256C77.2548 256 88 245.255 88 232C88 218.745 77.2548 208 64 208C50.7452 208 40 218.745 40 232C40 245.255 50.7452 256 64 256Z"
          fill="currentColor"
        />
        <path
          d="M128 128C141.255 128 152 117.255 152 104C152 90.7452 141.255 80 128 80C114.745 80 104 90.7452 104 104C104 117.255 114.745 128 128 128Z"
          fill="currentColor"
        />
        <path
          d="M64 256C37.4902 256 16 277.49 16 304H112C112 277.49 90.5098 256 64 256Z"
          fill="currentColor"
        />
        <path
          d="M256 336C300.183 336 336 300.183 336 256C336 211.817 300.183 176 256 176C211.817 176 176 211.817 176 256C176 300.183 211.817 336 256 336Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default MeetingsIcon;
