import { ArrowDropDownRounded } from "@mui/icons-material";
import { IconProps } from "./icons.interface";

export const ArrowDropdownRoundedIcon = (props: IconProps) => {
  const {
    width = "30px",
    height = "30px",
    sx = {},
    fill = "common.comet",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <ArrowDropDownRounded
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

export default ArrowDropdownRoundedIcon;
