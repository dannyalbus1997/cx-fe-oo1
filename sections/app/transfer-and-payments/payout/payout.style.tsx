export const payoutStyles = {
    mainContainer: {
      position: "relative",
      minHeight: "92vh",
      pb: 3,
    },
    headerContainer: {
      my: 3,
    },
    fromAccountSection: {
      borderRadius: "12px",
      p: 2,
      bgcolor: "common.white",
    },
    sectionHeader: {
      mb: 2,
    },
    currencySelectorContainer: {
      mt: 1,
      display: "flex",
      border: "1px solid",
      borderColor: "grayscale.200",
      borderRadius: "8px",
      bgcolor: "#F1F5F9",
      p: 0.5,
      gap: 0.5,
      width: {lg:"30%"},
    },
    currencyOption: (isSelected: boolean) => ({
      flex: 1,
      p: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 1,
      cursor: "pointer",
      borderRadius: "10px",
      bgcolor: isSelected ? "common.white" : "transparent",
      boxShadow: isSelected ? "0px 1px 3px rgba(0, 0, 0, 0.1)" : "none",
      transition: "all 0.2s ease",
      "&:hover": {
        bgcolor: isSelected ? "common.white" : "rgba(255, 255, 255, 0.5)",
      },
    }),
    currencyLabel: (isSelected: boolean) => ({
      fontWeight: isSelected ? 600 : 400,
    }),
    accountDisplayContainer: {
      mt: 1,
      border: "1px solid",
      borderColor: "grayscale.300",
      borderRadius: "18px",
      p: "16px",
      bgcolor: "common.white",
    },
    selectOptionContainer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      py: 1.5,
      px: 2,
    },
    toAccountSection: {
      borderRadius: "12px",
      p: 2,
      bgcolor: "common.white",
    },
    addBeneficiaryButton: {
      bgcolor: "grayscale.900",
      color: "common.white",
      textTransform: "none",
      fontSize: "14px",
      fontWeight: 400,
      "&:hover": {
        bgcolor: "grayscale.800",
      },
    },
    paymentDetailsContainer: {
      borderRadius: "12px",
      p: 2,
      bgcolor: "common.white",
    },
    recurringPaymentDescription: {
      mb: 0.5,
    },
    scheduleDetailsContainer: {
      mt: "20px !important",
      borderRadius: "12px",
      border: "1px solid",
      borderColor: "grayscale.300",
      p: 1,
      bgcolor: "common.white",
    },
    frequencySelectorContainer: {
      display: "flex",
      flexWrap:"wrap",
      justifyContent: "space-between",
      alignItems: "center",
      mb: 1,
    },
    frequencyOptionsContainer: {
      display: "flex",
      flexWrap:"wrap",
      gap: 1,
      my:1,
    },
    frequencyOption: (isSelected: boolean) => ({
      borderRadius: "9px",
      border: "1px solid",
      fontWeight: 600,
      fontSize: "14px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      p: "6px 16px",
      color: isSelected ? "success.main" : "grayscale.500",
      bgcolor: isSelected ? "success.100" : "common.white",
      borderColor: isSelected ? "success.main" : "grayscale.300",
      transition: "all 0.2s ease",
      "&:hover": {
        borderColor: isSelected ? "success.main" : "grayscale.400",
      },
    }),
    payNowButton: {
      bgcolor: "grayscale.900",
      color: "common.white",
      textTransform: "none",
      py: 0.8,
      fontSize: "14px",
      fontWeight: 400,
      "&:hover": {
        bgcolor: "grayscale.800",
      },
    },
    backButtonContainer: {
      textAlign: "right",
      mt: 2,
    },
    marginBottom:{
      mb:2
    },
    imageStyle: {
      borderRadius: "50%",
    },
  };
  