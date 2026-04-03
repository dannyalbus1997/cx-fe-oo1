export const accountDetailsStyles = {
  container: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    paddingRight: {
      xs: 0,
      sm: "8%",
      md: "20%",
      lg: "30%",
    },
    paddingLeft: {
      xs: 0,
      sm: "8%",
      md: "20%",
      lg: "30%",
    },
  },

  titleSection: {
    display: "flex",
    flexDirection: "column",
    gap: 1,
    textAlign: "center",
    mb: 2,
  },

  currencyCard: (isSelected: boolean) => ({
    width: {
      xs: "100%",
    },
    "@media (min-width: 450px)": {
      width: "300px",
    },
    maxWidth: "300px",
    minHeight: "100px",
    borderRadius: "12px",
    border: "1px solid",
    borderColor: isSelected ? "#7C3AED" : "grayscale.300",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    position: "relative",
    bgcolor: "common.white",
    cursor: "pointer",
  }),

  flagIconContainer: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  checkmarkContainer: {
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    bgcolor: "#7C3AED",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  checkIcon: {
    fontSize: "12px",
    color: "common.white",
  },

  sourceAccountContainer: {
    borderRadius: "12px",
    border: "1px solid",
    borderColor: "grayscale.300",
    p: 2,
  },

  radioGroup: {
    gap: 0,
  },

  accountItem: (isLast: boolean) => ({
    display: "flex",
    flexDirection: {
      xs: "column",
      md: "row",
    },
    justifyContent: "space-between",
    alignItems: {
      xs: "flex-start",
      md: "center",
    },
    gap: {
      xs: 2,
      md: 0,
    },
    py: 2,
    borderBottom: isLast ? "none" : "1px solid",
    borderColor: "grayscale.200",
  }),

  accountRightSection: {
    display: "flex",
    alignItems: "center",
    gap: 2,
    width: {
      xs: "100%",
      sm: "auto",
    },
    justifyContent: {
      xs: "space-between",
      sm: "flex-end",
    },
  },

  balanceContainer: {
    textAlign: { xs: "left", sm: "right" },
  },

  balanceLabel: {
    display: "block",
  },

  radio: {
    p: 0,
    "& .MuiSvgIcon-root": {
      display: "none",
    },
  },

  radioIcon: {
    width: 20,
    height: 20,
    borderRadius: "50%",
    border: "1px solid",
    borderColor: "grayscale.300",
    bgcolor: "common.white",
    display: "inline-block",
  },

  radioCheckedIcon: {
    position: "relative",
    width: 20,
    height: 20,
    borderRadius: "50%",
    border: "2px solid",
    borderColor: "tertiary.800",
    bgcolor: "common.white",
    display: "inline-block",
    "&::before": {
      content: '""',
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: "10px",
      height: "10px",
      borderRadius: "50%",
      bgcolor: "primary.800",
    },
  },
  sourceAccountStack: {
    mb: 2,
  },
};

