import { pxToRem } from "@shared/utils";

const commonFlexCenter = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const commonFlexCenterColumn = {
  display: "flex",
  flexDirection: "column",
};

export const cardsStyles = {
  cardContainer: {
    width: "100%",
    minWidth: pxToRem(195),
    height: pxToRem(144),
    borderRadius: pxToRem(20),
    padding: pxToRem(24),
    backgroundColor: "common.white",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    display: "flex",
    alignItems: "center",
    gap: pxToRem(22),
    cursor: "pointer",
    transition: "box-shadow 0.3s ease",
    "&:hover": {
      boxShadow: "0 8px 30px rgba(0, 0, 0, 0.15)",
    },
  },

  iconContainer: (iconBackgroundColor?: string) => ({
    ...commonFlexCenter,
    flexShrink: 0,
    width: pxToRem(80),
    height: pxToRem(80),
    borderRadius: pxToRem(240),
    padding: pxToRem(18),
    gap: pxToRem(12),
    backgroundColor: iconBackgroundColor || "grayscale.100",
    boxShadow: "0px 4.8px 52.8px 0px rgba(0, 0, 0, 0.05)",
  }),

  iconInnerContainer: {
    ...commonFlexCenter,
    width: "100%",
    height: "100%",
  },

  contentContainer: {
    ...commonFlexCenterColumn,
    gap: pxToRem(2),
    flex: 1,
    minWidth: 0,
  },


  trendTextTypography: (trendColor?: string) => ({
    color: trendColor || "success.600",
  }),

  valueContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    flexShrink: 0,
  },

  valueText: (valueColor?: string) => ({
    lineHeight: "132%",
    letterSpacing: "-0.02em",
    textAlign: "right",
    color: valueColor || "grayscale.900",
    display: "inline-block",
  }),

  gridContainer: {
    width: "100%",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: pxToRem(24),
    rowGap: pxToRem(32),
    "@media (max-width: 1200px)": {
      gridTemplateColumns: "repeat(2, 1fr)",
    },
    "@media (max-width: 768px)": {
      gridTemplateColumns: "1fr",
    },
  },
};
