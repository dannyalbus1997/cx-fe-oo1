import { Typography } from "@mui/material";

const CustomTypography = (props: any) => {
  const {
    children,
    align = "inherit",
    customStyles,
    variant,
    color,
    fontWeight,
    gutterBottom,
    noWrap = false,
    letterSpacing = "normal",
    lineHeight = "normal",
    component = "span",
    isCapital = false,
    onClick = undefined,
  } = props;

  return (
    <Typography
      gutterBottom={gutterBottom}
      variant={variant}
      component={component}
      sx={{
        textAlign: align,
        fontWeight,
        color,
        letterSpacing,
        lineHeight,
        textTransform: isCapital ? "capitalize" : "none",
        ...customStyles,
      }}
      noWrap={noWrap}
      onClick={onClick}
    >
      {children}
    </Typography>
  );
};

export default CustomTypography;
