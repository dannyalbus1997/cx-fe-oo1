import { Divider } from "@mui/material";

const CommonDivider = (props: any) => {
  const {
    orientation = "horizontal",
    flexItem = false,
    color = "grayscale.300",
    variant = "fullWidth",
    textAlign = "center",
    my = 0,
    borderColor = "none",
    customStyles,
  } = props;

  return (
    <Divider
      orientation={orientation}
      flexItem={flexItem}
      variant={variant}
      textAlign={textAlign}
      color={color}
      sx={{
        my,
        color,
        borderColor,
        ...customStyles,
      }}
    />
  );
};

export default CommonDivider;
