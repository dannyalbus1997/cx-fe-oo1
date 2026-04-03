import { Box } from "@mui/material";

const BoxLayout = (props: any) => {
  const {
    children,
    customStyles,
    component = "div",
    onClick = undefined,
    ref = undefined,
    ...rest
  } = props;

  return (
    <Box
      component={component}
      sx={customStyles}
      onClick={onClick}
      ref={ref}
      {...rest}
    >
      {children}
    </Box>
  );
};

export default BoxLayout;
