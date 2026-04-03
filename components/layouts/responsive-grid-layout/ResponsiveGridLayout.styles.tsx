export const responsiveGridStyles = {
  container: ({
    minItemWidth,
    spacing,
    paddingTop,
    paddingBottom,
    paddingLeft,
    paddingRight,
  }: any = {}) => ({
    display: "grid",
    gap: spacing,
    paddingTop,
    paddingBottom,
    paddingLeft,
    paddingRight,
    minWidth: 0,
    gridTemplateColumns: `repeat(auto-fill, minmax(min(${minItemWidth}px, 100%), 1fr))`,
  }),
};
