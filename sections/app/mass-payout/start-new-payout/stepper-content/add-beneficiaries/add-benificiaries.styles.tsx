export const addBeneficiariesStyles = {};

export const addManuallySectionStyles = {
  topCard: {
    display: "flex",
    gap: 2,
    flexWrap: { xs: "wrap", md: "nowrap" },
    border: "1px solid",
    borderColor: "grayscale.300",
    borderRadius: "14px",
    padding: { xs: "8px", sm: "16px", md: "24px" },
    maxWidth: "676px",
    width: "100%",
  },
  topCardInner: {
    flex: 1,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 2,
    flexWrap: "wrap",
  },
  savedBeneficiariesCard: {
    bgcolor: "common.white",
    borderRadius: "14px",
    border: "1px solid",
    borderColor: "grayscale.300",
    maxWidth: "676px",
    width: "100%",
  },
  listContainer: {
    maxHeight: "300px",
    overflow: "auto",
  },
  beneficiaryRow: {
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    alignItems: { xs: "flex-start", md: "center" },
    padding: "16px 24px",
    cursor: "pointer",
    "&:hover": {
      bgcolor: "grayscale.50",
    },
  },
  beneficiaryRowContent: {
    flex: 1,
    minWidth: 0,
  },
  beneficiaryName: {
    fontWeight: 600,
    mb: 0.5,
  },
  beneficiarySubtext: {
    fontSize: "14px",
  },
  beneficiaryBankName: {
    fontSize: "14px",
    fontWeight: 500,
  },
  checkbox: {
    padding: 0,
    marginRight: 2,
    "&.Mui-checked": {
      color: "primary.main",
    },
  },
  divider: {
    borderColor: "grayscale.200",
  },
  emptyState: {
    padding: "40px 24px",
    textAlign: "center",
  },
};
