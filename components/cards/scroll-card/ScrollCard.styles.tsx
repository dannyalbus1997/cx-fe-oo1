import { pxToRem } from "@shared/utils";

export const scrollCardStyles = {
  container: {
    padding: 2,
    borderRadius: 2,
    boxShadow: 26,
    backgroundColor: "common.white",
  },
  scrollableContainer: {
    flex: 1,
    overflowY: "scroll",
    paddingRight: 1,
    maxHeight: pxToRem(400),
    minHeight: pxToRem(400),
  },
};
