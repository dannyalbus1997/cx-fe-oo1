import { CardMedia as UiCardMedia } from "@mui/material";

export const CardMedia = (props: any) => {
  const {
    children,
    customStyles = {},
    component = "div",
    image,
    src,
    onClick = undefined,
  } = props;

  return (
    <UiCardMedia
      component={component}
      image={image}
      src={src}
      onClick={onClick}
      sx={customStyles}
    >
      {children}
    </UiCardMedia>
  );
};

export default CardMedia;
