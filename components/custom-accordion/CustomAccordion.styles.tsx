export const customAccordionStyles = {
  accordionParent: ({ sxParentAccordion, inlineHeaderRequired }: any) => ({
    boxShadow: "none",
    borderColor: "grey.900",
    borderRadius: `${(sxParentAccordion as any)?.borderRadius ?? "25px"} !important`,
    backgroundColor: "transparent",
    "& .MuiAccordionSummary-content": {
      display: inlineHeaderRequired ? "flex !important" : "block",
      justifyContent: "space-between",
      alignItems: "center",
    },
    "&:not(:last-child)": {
      borderBottom: 0,
    },
    "&:before": {
      display: "none",
    },
    "&:first-of-type": {
      borderTopLeftRadius: `${(sxParentAccordion as any)?.borderRadius ?? "25px"} !important`,
      borderTopRightRadius: `${(sxParentAccordion as any)?.borderRadius ?? "25px"} !important`,
    },

    "&:last-of-type": {
      borderBottomLeftRadius: `${(sxParentAccordion as any)?.borderRadius ?? "25px"} !important`,
      borderBottomRightRadius: `${(sxParentAccordion as any)?.borderRadius ?? "25px"} !important`,
    },
    ...(sxParentAccordion as object),
  }),
  accordionSummary: ({ sx, sxAccordionSummary }: any) => ({
    display: "flex",
    marginTop: "3px",
    "&.MuiAccordionSummary-content": {
      display: "block",
    },
    ...sxAccordionSummary,
    ...sx,
  }),
  accordionDetails: ({ sx, sxAccordionDetails }: any) => ({
    "& .Mui-focusVisible": {
      backgroundColor: "transparent !important",
    },
    "& .MuiAccordionSummary-root": {
      backgroundColor: "transparent !important",
    },
    ...sxAccordionDetails,
    ...sx,
  }),
};
