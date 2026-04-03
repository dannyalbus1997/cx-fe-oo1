export const addBeneficiariesModalStyles = {
  contentWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: { xs: 1.5, "@media (maxWidth: 360px)": 1 },
    py: { xs: 1, "@media (maxWidth: 360px)": 0.5 },
    "& .MuiAutocomplete-root .MuiFilledInput-root": {
      paddingTop: 0,
      paddingLeft: 0,
    },
  },
  inputSx: (hasSelection: boolean) => ({
    mt: { xs: 0.5, "@media (maxWidth: 360px)": 0.25 },
    ".MuiAutocomplete-input": {
      color: hasSelection ? "grayscale.800" : "grey.400",
      fontSize: { xs: "1.4rem", "@media (maxWidth: 360px)": "1.3rem" },
    },
    ".MuiAutocomplete-endAdornment .MuiSvgIcon-root": {
      color: "common.comet",
      width: { xs: "1.5em", "@media (maxWidth: 360px)": "1.25em" },
      height: { xs: "1.5em", "@media (maxWidth: 360px)": "1.25em" },
    },
  }),
  optionRow: {
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    borderBottom: "1px solid",
    borderColor: "#E5E7EB",
  },
  checkbox: {
    padding: 0,
    marginRight: { xs: 2, "@media (maxWidth: 360px)": 1 },
    "&.Mui-checked": {
      color: "primary.main",
    },
    "& .MuiSvgIcon-root": {
      fontSize: { xs: "2rem", "@media (maxWidth: 360px)": "1.75rem" },
    },
  },
  optionContent: {
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
  },
  optionName: {
    fontWeight: 600,
    mb: { xs: 0.5, "@media (maxWidth: 360px)": 0.25 },
    fontSize: { xs: "1.6rem", "@media (maxWidth: 360px)": "1.4rem" },
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  optionSubtext: {
    fontSize: { xs: "1.4rem", "@media (maxWidth: 360px)": "1.2rem" },
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  optionBank: {
    fontSize: { xs: "1.4rem", "@media (maxWidth: 360px)": "1.2rem" },
    fontWeight: 500,
    display: { xs: "block", "@media (maxWidth: 360px)": "none" },
    ml: { xs: 1, "@media (maxWidth: 360px)": 0 },
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: { xs: "120px", "@media (maxWidth: 360px)": "100px" },
  },
  listbox: {
    maxHeight: { xs: "400px", "@media (maxWidth: 360px)": "300px" },
    "& .MuiAutocomplete-option": {
      "&:hover": {
        bgcolor: "grayscale.50",
      },
      padding: { xs: "16px 24px", "@media (maxWidth: 360px)": "12px 16px" },
    },
  },
  paperFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    padding: { xs: "16px 24px", "@media (maxWidth: 360px)": "12px 16px" },
    gap: { xs: 2, "@media (maxWidth: 360px)": 1 },
  },
  addButton: {
    flex: 1,
    minWidth: { xs: "120px", "@media (maxWidth: 360px)": "100px" },
    fontSize: { xs: "1.4rem", "@media (maxWidth: 360px)": "1.3rem" },
    py: { xs: 1, "@media (maxWidth: 360px)": 0.75 },
  },
  card: {
    p: { xs: "8px", md: "24px" },
    border: "1px solid",
    borderColor: "grayscale.300",
    bgcolor: "common.white",
    borderRadius: "14px",
    width: "100%",
    my:1
  },
  cardHeader: {
    mb: "24px",
  },
  scrollArea: {
    maxHeight: "300px",
    overflow: "auto",
  },
  beneficiaryRow: {
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    alignItems: { xs: "flex-start", md: "center" },
    padding: { xs: "8px 16px", md: "16px 24px" },
    justifyContent: "space-between",
    border: "1px solid",
    borderColor: "grayscale.300",
    borderRadius: "10px",
    gap: { xs: 0, md: 1 },
    mb: "16px",
  },
  summaryBox: {
    bgcolor: "grayscale.100",
    p: "12px 16px",
    borderRadius: "8px",
  },
  summaryRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    mb: "8px",
  },
  summaryRowLast: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  divider: {
    my: "12px",
    borderColor: "grayscale.300",
  },
  emptyState: {
    padding: "40px 24px",
    textAlign: "center",
  },
};
