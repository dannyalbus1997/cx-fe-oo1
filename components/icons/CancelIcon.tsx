import { Cancel } from "@mui/icons-material";

export const CancelIcon = (props: any) => {
  const {
    width = "20px",
    height = "20px",
    sx = {},
    fill = "common.white",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <Cancel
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

export default CancelIcon;
