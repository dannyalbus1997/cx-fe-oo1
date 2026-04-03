import { ACCORDION_VARIANTS } from "@shared/utils";
import { ArrowDropdownRoundedIcon } from "../icons";

export const expandIcons = {
  [ACCORDION_VARIANTS?.INHERIT]: <ArrowDropdownRoundedIcon />,
  [ACCORDION_VARIANTS?.SECONDARY]: <ArrowDropdownRoundedIcon />,
  [ACCORDION_VARIANTS?.TERTIARY]: <ArrowDropdownRoundedIcon />,
  [ACCORDION_VARIANTS?.CARD]: <ArrowDropdownRoundedIcon />,
} as const;

export const accordionStyles: any = {
  [ACCORDION_VARIANTS?.SECONDARY]: {
    summary: {
      backgroundColor: "primary.200",
      borderRadius: 1,
    },
    details: {
      backgroundColor: "common.white",
      height: "100%",
    },
    root: {
      mt: 1,
    },
  },
  [ACCORDION_VARIANTS?.INHERIT]: {
    summary: {
      backgroundColor: "inherit",
      color: "inherit",
    },
  },
  [ACCORDION_VARIANTS?.TERTIARY]: {
    summary: {
      backgroundColor: "common.white",
      color: `grey.600 !important`,
      borderRadius: 2,
      borderLeft: `4px solid`,
      borderLeftColor: "primary.main",
      flexDirection: "row-reverse",
      height: 55,
    },
    summaryContent: {
      ml: 1,
      borderLeft: `4px solid`,
      borderLeftColor: "primary.main",
    },
    details: {
      backgroundColor: "common.white",
      boxShadow: 29,
      padding: 2,
      my: 1,
      borderRadius: 2,
      pl: 6,
    },
    root: {
      mb: 2,
    },
  },
  [ACCORDION_VARIANTS?.CARD]: {
    root: {
      mt: 3,
      borderRadius: "8px !important",
      boxShadow: 29,
      "&.Mui-expanded": {
        boxShadow: 34,
      },
    },
  },
} as const;
