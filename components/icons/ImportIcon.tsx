import { SvgIcon } from "@mui/material";

export const ImportIcon = (props: any) => {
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
        <path
          d="M14.0003 7.5H10.6253V11.2L12.3503 9.475C12.4753 9.35 12.6337 9.29167 12.792 9.29167C12.9503 9.29167 13.1087 9.35 13.2337 9.475C13.4753 9.71667 13.4753 10.1167 13.2337 10.3583L10.442 13.15C10.2003 13.3917 9.80033 13.3917 9.55866 13.15L6.76699 10.3583C6.52533 10.1167 6.52533 9.71667 6.76699 9.475C7.00866 9.23333 7.40866 9.23333 7.65033 9.475L9.37533 11.2V7.5H6.00033C3.33366 7.5 1.66699 9.16667 1.66699 11.8333V13.9917C1.66699 16.6667 3.33366 18.3333 6.00033 18.3333H13.992C16.6587 18.3333 18.3253 16.6667 18.3253 14V11.8333C18.3337 9.16667 16.667 7.5 14.0003 7.5Z"
          fill="currentColor"
        />
        <path
          d="M10.625 2.28906C10.625 1.9474 10.3417 1.66406 10 1.66406C9.65833 1.66406 9.375 1.9474 9.375 2.28906V7.4974H10.625V2.28906Z"
          fill="currentColor"
        />
      </svg>
    </SvgIcon>
  );
};

export default ImportIcon;
