import { ArrowRight } from "@mui/icons-material";
import { IconProps } from "./icons.interface";

export const ArrowRightIcon = (props: IconProps) => {
  const {
    width = "30px",
    height = "30px",
    sx = {},
    fill = "common.comet",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <ArrowRight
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

export default ArrowRightIcon;
