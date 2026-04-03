import { CardContent as UiCardContent } from "@mui/material";

export const CardContent = (props: any) => {
  const { children, customStyles = {}, component = "div" } = props;
  return (
    <UiCardContent sx={customStyles} component={component}>
      {children}
    </UiCardContent>
  );
};

export default CardContent;
