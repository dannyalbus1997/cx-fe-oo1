import { pxToRem } from "@shared/utils";

export const timelineCardStyles = {
  container: (backgroundColor: string = "transparent") => ({
    backgroundColor,
    borderRadius: 2,
    p: 1,
  }),
  dividerStyles: {
    height: pxToRem(30),
    borderColor: "grey.400",
    margin: "auto",
  },
};
