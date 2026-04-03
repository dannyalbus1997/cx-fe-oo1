import { memo } from "react";
import { BoxLayout } from "../box-layout";
import { ResponsiveGridPropsI } from "./ResponsiveGridLayout.interface";
import { responsiveGridStyles } from "./ResponsiveGridLayout.styles";

export const ResponsiveGridLayout = memo((props: ResponsiveGridPropsI) => {
  const {
    minItemWidth = 260,
    gap = 3,
    spacing = gap,
    paddingTop = 2,
    paddingBottom = 2,
    paddingLeft = 0,
    paddingRight = 0,
    children,
  } = props;

  return (
    <BoxLayout
      customStyles={responsiveGridStyles?.container({
        spacing,
        minItemWidth,
        paddingTop,
        paddingBottom,
        paddingLeft,
        paddingRight,
      })}
    >
      {children}
    </BoxLayout>
  );
});

export default ResponsiveGridLayout;
