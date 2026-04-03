export const paymentOverviewModalStyles = {
  amountBanner: {
    bgcolor: "primary.700",
    borderRadius: "8px",
    p: 1,
    mb: 1.5,
    textAlign: "center",
  },
  amountBannerTypography: {
    color: "common.white",
    fontWeight: 600,
  },
  scheduleDetailsContainer: {
    border: "1px solid",
    borderColor: "grayscale.300",
    borderRadius: "8px",
    p: 1.5,
    mb: 1.5,
  },
  scheduleTextField: {
    "& .MuiInputBase-root.Mui-disabled": {
      backgroundColor: "grayscale.200",
      "&:hover": {
        borderColor: "grayscale.300",
      },
    },
    "& .MuiInputBase-input.Mui-disabled": {
      WebkitTextFillColor: "text.primary",
      backgroundColor: "grayscale.200",
    },
  },
  paymentFrequencyContainer: {
    display: "flex",
    alignItems: "center",
    gap: 0.5,
    mb: 1,
  },
  paymentFrequencyOption: (isSelected: boolean) => ({
    borderRadius: "9px",
    border: "1px solid",
    borderColor: isSelected ? "success.main" : "grayscale.300",
    bgcolor: isSelected ? "success.100" : "common.white",
    color: isSelected ? "success.main" : "grayscale.500",
    fontWeight: 600,
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    p: "6px 16px",
  }),
  paymentSummaryContainer: {
    bgcolor: "grayscale.100",
    borderRadius: "8px",
    p: 1.5,
    mb: 1.5,
  },
  accountSectionContainer: {
    bgcolor: "grayscale.100",
    borderRadius: "8px",
    p: 1.5,
    mb: 1.5,
  },
  accountSectionTitle: {
    mb: 1.5,
  },
  divider: {
    my: 0.5,
  },
  acceptButton: {
    bgcolor: "grayscale.900",
    color: "common.white",
    textTransform: "none",
    "&:hover": {
      bgcolor: "grayscale.800",
    },
  },
};


