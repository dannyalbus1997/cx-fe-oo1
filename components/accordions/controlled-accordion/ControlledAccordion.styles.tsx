export const controllerdAccordionStyles = ({
  accordionVariantStyles,
  summaryRootStyles,
  summaryContentStyles,
  customStyles,
}: any) => {
  return {
    "& .MuiAccordionSummary-root": {
      ...accordionVariantStyles?.summary,
      ...summaryRootStyles,
    },
    "& .MuiAccordionSummary-content": {
      alignItems: "center",
      ...accordionVariantStyles?.summaryContent,
      ...summaryContentStyles,
    },
    "& .MuiAccordionDetails-root": {
      ...accordionVariantStyles?.details,
    },
    "&.MuiPaper-root": {
      borderRadius: 2,
      boxShadow: "none",
      backgroundColor: "transparent",
    },
    ...accordionVariantStyles?.root,
    ...customStyles,
  };
};
