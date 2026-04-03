import { WatchLaterRounded } from "@mui/icons-material";
import { IconProps } from "./icons.interface";

export const WatchLaterRoundedIcon = (props: IconProps) => {
  const {
    width = "30px",
    height = "30px",
    sx = {},
    fill = "common.orange",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <WatchLaterRounded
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

export default WatchLaterRoundedIcon;
