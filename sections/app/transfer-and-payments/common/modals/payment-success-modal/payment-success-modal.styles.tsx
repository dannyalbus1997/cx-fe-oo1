export const paymentSuccessModalStyles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    py: 4,
    px: 2,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    bgcolor: "common.black",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    mb: 3,
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
  },
  icon: {
    fontSize: 48,
    color: "common.white",
  },
  title: {
    fontWeight: 700,
    color: "grayscale.900",
    mb: 1,
    textAlign: "center",
  },
  message: {
    color: "grayscale.800",
    mb: 4,
    textAlign: "center",
  },
  buttonsContainer: {
    width: "100%",
    mt: 2,
  },
  viewButton: {
    borderColor: "grayscale.300",
    color: "grayscale.900",
    textTransform: "none",
    py: 1.5,
    "&:hover": {
      borderColor: "grayscale.400",
      bgcolor: "grayscale.50",
    },
  },
  makeAnotherButton: {
    bgcolor: "grayscale.900",
    color: "common.white",
    textTransform: "none",
    py: 1.5,
    "&:hover": {
      bgcolor: "grayscale.800",
    },
  },
};


