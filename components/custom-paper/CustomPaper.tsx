import { Paper } from "@mui/material";

const CustomPaper = (props: any) => {
  const {
    children,
    elevation = 1,
    customStyles,
    component = "div",
    square = false,
    variant = "elevation",
  } = props;

  return (
    <Paper
      elevation={elevation}
      sx={customStyles}
      component={component}
      square={square}
      variant={variant}
    >
      {children}
    </Paper>
  );
};

export default CustomPaper;
