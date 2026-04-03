import { List } from "@mui/icons-material";

export const ListIcon = (props: any) => {
  const {
    width = "16px",
    height = "16px",
    sx = {},
    fill = "common.comet",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <List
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

export default ListIcon;
