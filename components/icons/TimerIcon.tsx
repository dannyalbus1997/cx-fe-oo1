import { Timer } from "@mui/icons-material";
import { IconProps } from "./icons.interface";

export const TimerIcon = (props: IconProps) => {
  const {
    width = "24px",
    height = "24px",
    sx = {},
    fill = "common.comet",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <Timer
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

export default TimerIcon;
