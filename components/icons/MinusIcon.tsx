import { Remove } from "@mui/icons-material";
import { IconProps } from "./icons.interface";

export const MinusIcon = (props: IconProps) => {
  const {
    width = "24px",
    height = "24px",
    sx = {},
    fill = "grey.800",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <Remove
      sx={{
        width,
        height,
        color: iconColor,
        "&:hover": { color: hoverColor },
        ...sx,
      }}
    />
  );
};

export default MinusIcon;
