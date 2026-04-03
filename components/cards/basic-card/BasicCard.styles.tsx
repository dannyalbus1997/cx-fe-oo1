export const basicCardStyles = {
  container: (
    customStyles: any,
    {
      padding = 2,
      borderRadius = 2,
      boxShadow = 26,
      backgroundColor = "common.white",
      height,
    }: any = {},
  ) => ({
    padding,
    borderRadius,
    boxShadow,
    backgroundColor,
    height,
    ...customStyles,
  }),
};
