"use client";
import { Grid2 } from "@mui/material";
import { ItemGridLayoutPropsI } from "../layouts.interface";

export const ItemGridLayout = (props: ItemGridLayoutPropsI) => {
  const {
    xs = 12,
    sm,
    md,
    lg,
    xl,
    customStyles,
    children,
    gridSize = undefined,
    container = false,
    spacing = 0,
    offset,
  } = props;

  const gridSizes = !!gridSize
    ? gridSize
    : {
        xs,
        sm: sm ?? xs,
        md: md ?? sm ?? xs,
        lg: lg ?? md ?? sm ?? xs,
        xl: xl ?? lg ?? md ?? sm ?? xs,
      };

  return (
    <Grid2
      size={gridSizes}
      sx={customStyles}
      container={container}
      spacing={spacing}
      offset={offset}
    >
      {children}
    </Grid2>
  );
};

export default ItemGridLayout;
