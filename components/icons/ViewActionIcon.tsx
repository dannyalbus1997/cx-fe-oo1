"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

interface ExtendedIconProps extends IconProps {
  bgColor?: string;
}

const ViewActionIcon = (props: ExtendedIconProps) => {
  const {
    width = "24px",
    height = "24px",
    sx = {},
    iconColor = "warning.500",
    bgColor = "transparent",
    hoverColor,
    ...rest
  } = props;

  return (
    <SvgIcon
      {...rest}
      sx={{
        width,
        height,
        color: iconColor,
        backgroundColor: bgColor,
        borderRadius: "4px",
        "&:hover": { color: hoverColor },
        ...sx,
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill={iconColor}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M10.0001 6.45898C8.04177 6.45898 6.45841 8.04234 6.45841 10.0007C6.45841 11.959 8.04177 13.5423 10.0001 13.5423C11.9584 13.5423 13.5417 11.959 13.5417 10.0007C13.5417 8.04234 11.9584 6.45898 10.0001 6.45898ZM7.70841 10.0007C7.70841 8.7327 8.73213 7.70898 10.0001 7.70898C11.268 7.70898 12.2917 8.7327 12.2917 10.0007C12.2917 11.2686 11.268 12.2923 10.0001 12.2923C8.73213 12.2923 7.70841 11.2686 7.70841 10.0007Z"
          fill={iconColor}
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18.7856 9.00665C15.77 0.609763 4.23019 0.609764 1.21457 9.00665C0.98414 9.64828 0.98414 10.353 1.21457 10.9947C4.23019 19.3915 15.77 19.3915 18.7856 10.9947C19.016 10.353 19.016 9.64828 18.7856 9.00665ZM2.39101 9.42915C5.01038 2.1356 14.9898 2.1356 17.6092 9.42915C17.7415 9.79766 17.7415 10.2036 17.6092 10.5722C14.9898 17.8657 5.01038 17.8657 2.39101 10.5722C2.25866 10.2036 2.25866 9.79766 2.39101 9.42915Z"
          fill={iconColor}
        />
      </svg>
    </SvgIcon>
  );
};

export default ViewActionIcon;
