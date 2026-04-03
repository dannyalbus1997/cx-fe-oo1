import { Skeleton } from "@mui/material";

export const CustomSkeleton = (props: any) => {
  const {
    animation = "wave",
    variant = "rounded",
    width = "95%",
    height = 50,
    backgroundColor = "grayscale.300",
    customStyles,
    children,
    component,
  } = props;

  return (
    <Skeleton
      animation={animation}
      variant={variant}
      width={width}
      height={height}
      component={component}
      sx={{
        backgroundColor,
        ...customStyles,
      }}
    >
      {children}
    </Skeleton>
  );
};

export default CustomSkeleton;
