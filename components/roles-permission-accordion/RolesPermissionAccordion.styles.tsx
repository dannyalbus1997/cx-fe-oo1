export const rolesPermissionAccordionStyles = {
  accordionParent: ({ sxParentAccordion, depth = 0 }: any) => {
    const { backgroundColor, bgcolor, borderRadius, ...restParentStyles } =
      (sxParentAccordion as any) || {};
    return {
      boxShadow: "none",
      borderRadius: "12px !important",
      backgroundColor: "white",
      border: "none",
      marginLeft: depth > 0 ? 3 : 0,
      "& .MuiAccordionSummary-content": {
        margin: "12px 16px !important",
      },
      "&:not(:last-child)": {
        borderBottom: 0,
      },
      "&:before": {
        display: "none",
      },
      ...restParentStyles,
    };
  },
  accordionSummary: ({
    sxAccordionSummary,
    headerBgColor,
    headerBorderRadius,
  }: any) => ({
    display: "flex",
    minHeight: "42px",
    padding: 0,
    borderRadius: headerBorderRadius || "12px",
    "&.Mui-expanded": {
      minHeight: "42px",
      borderRadius: headerBorderRadius || "12px 12px 0 0",
    },
    "& .MuiAccordionSummary-content.Mui-expanded": {
      margin: "12px 16px !important",
    },
    ...sxAccordionSummary,
    backgroundColor:
      headerBgColor ||
      (sxAccordionSummary as any)?.bgcolor ||
      (sxAccordionSummary as any)?.backgroundColor,
  }),
  accordionDetails: ({ sxAccordionDetails, hasChildren }: any) => ({
    padding: hasChildren ? "12px 0px 3px 35px" : "12px 16px 16px 16px",
    "& .Mui-focusVisible": {
      backgroundColor: "transparent !important",
    },
    ...sxAccordionDetails,
  }),
  headerContainer: {
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    alignItems: "center",
  },
  titleContainer: {
    display: "flex",
    alignItems: "center",
    gap: 0.5,
  },
  checkboxContainer: {
    display: "flex",
    alignItems: "center",
  },
  expandIconButton: {
    p: 0,
    width: 20,
    height: 20,
    minWidth: 20,
    marginRight: 0.5,
  },
  expandIconWrapper: {
    width: 20,
    height: 20,
    borderRadius: "50%",
    border: "1px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },
  expandIcon: {
    fontSize: "12px",
  },
  expandIconPlaceholder: {
    width: 16,
    height: 16,
  },
  checkboxItemsContainer: (checkboxItemsSpacing: number) => ({
    display: "flex",
    flexDirection: "column",
    gap: checkboxItemsSpacing,
  }),
  checkboxItemWrapper: (depth: number) => ({
    pl: 0,
  }),
  checkbox: {
    p: 0,
    "&:hover": {
      bgcolor: "transparent",
    },
  },
  checkboxIcon: {
    width: 16,
    height: 16,
    border: "2px solid",
    borderColor: "grey.400",
    borderRadius: "4px",
    bgcolor: "white",
  },
  checkboxCheckedIcon: {
    width: 16,
    height: 16,
    border: "2px solid",
    borderColor: "tertiary.800",
    borderRadius: "4px",
    bgcolor: "tertiary.800",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxIndeterminateIcon: {
    width: 8,
    height: 2,
    bgcolor: "white",
    borderRadius: 1,
  },
  formControlLabel: {
    margin: 0,
    "& .MuiFormControlLabel-label": {
      marginLeft: 3,
    },
  },
  labelTypography: {
    color: "primary.main",
    ml: 1,
  },
};
