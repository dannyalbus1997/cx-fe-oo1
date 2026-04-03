import { CheckCircle } from "@mui/icons-material";

export const CheckCircleIcon = (props: any) => {
  const {
    width = "20px",
    height = "20px",
    sx = {},
    fill = "common.white",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <CheckCircle
      sx={{
        width,
        height,
        color: iconColor,
        "&:hover": {
          color: hoverColor,
        },
        ...sx,
      }}
    />
  );
};

export default CheckCircleIcon;
