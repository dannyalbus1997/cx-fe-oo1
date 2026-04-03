import { SvgIcon } from "@mui/material";

export const ArchiveItemIcon = (props: any) => {
  const {
    width = "20px",
    height = "20px",
    color = "primary.main",
    iconColor = color,
    hoverColor,
    sx,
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
        width="21"
        height="20"
        viewBox="0 0 21 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.0495 4.16602V5.83268C19.0495 7.35768 18.3578 8.18268 16.9661 8.30768C16.8328 8.32435 16.6911 8.33268 16.5495 8.33268H4.88281C4.74115 8.33268 4.59948 8.32435 4.46615 8.30768C3.07448 8.18268 2.38281 7.35768 2.38281 5.83268V4.16602C2.38281 2.49935 3.21615 1.66602 4.88281 1.66602H16.5495C18.2161 1.66602 19.0495 2.49935 19.0495 4.16602Z"
          fill="currentColor"
        />
        <path
          d="M5.29818 9.375C4.83984 9.375 4.46484 9.75 4.46484 10.2083V15.8333C4.46484 17.5 4.88151 18.3333 6.96484 18.3333H14.4648C16.5482 18.3333 16.9648 17.5 16.9648 15.8333V10.2083C16.9648 9.75 16.5898 9.375 16.1315 9.375H5.29818ZM12.2315 13.125H9.19818C8.85651 13.125 8.57318 12.8417 8.57318 12.5C8.57318 12.1583 8.85651 11.875 9.19818 11.875H12.2315C12.5732 11.875 12.8565 12.1583 12.8565 12.5C12.8565 12.8417 12.5732 13.125 12.2315 13.125Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default ArchiveItemIcon;
