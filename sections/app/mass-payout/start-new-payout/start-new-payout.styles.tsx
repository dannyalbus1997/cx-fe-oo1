export const startNewPayoutStyles = {
  mainContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    p: { xs: "8px", sm: "16px", md: "32px", lg: "40px", xl: "48px" },
    minHeight: 0,
    overflow: "hidden",
  },

  stepperContainer: {
    my: 4,
    overflow: "auto",
  },

  stepperWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    width: "100%",
    gap: 1,
  },

  stepItem: (isLast: boolean) => ({
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    flex: isLast ? "0 0 auto" : 1,
    position: "relative",
    zIndex: 2,
    gap: 1,
  }),

  stepCircle: (isCompleted: boolean, isActive: boolean, isPending: boolean) => ({
    width: { xs: 40, sm: 40, md: 40, lg: 40, xl: 40 },
    height: { xs: 40, sm: 40, md: 40, lg: 40, xl: 40 },
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    flexShrink: 0,
    ...(isCompleted && {
      backgroundColor: "primary.800",
      border: "1px solid",
      borderColor: "primary.800",
      color: "white",
    }),
    ...(isActive && {
      border: "1px solid",
      borderColor: "primary.800",
      backgroundColor: "white",
    }),
    ...(isPending && {
      border: "1px solid",
      borderColor: "primary.800",
      backgroundColor: "white",
    }),
  }),

  checkIcon: {
    fontSize: 28,
    color: "white",
  },

  activeStepDot: {
    width: { xs: 16, sm: 16, md: 16, lg: 16, xl: 16 },
    height: { xs: 16, sm: 16, md: 16, lg: 16, xl: 16 },
    borderRadius: "50%",
    backgroundColor: "primary.800",
  },

  connectingLine: (isCompleted: boolean) => ({
    flex: 1,
    height: 2,
    position: "relative",
    zIndex: 1,
    backgroundColor: isCompleted ? "grayscale.300" : "grayscale.300",
    minWidth: "20px",
  }),

  contentContainer: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    borderRadius: "25px",
    padding: { xs: "16px", sm: "24px", md: "32px", lg: "40px", xl: "48px" },
    bgcolor: "common.white",
  },

  buttonsContainer: {
    display: "flex",
    flexDirection: { xxs: "column", sm: "row" },
    justifyContent: "flex-end",
    width: { xxs: "100%", sm: "auto" },
    gap: 2,
    mt: "16px",
  },

  cancelButton: {
    width: { xxs: "100%", sm: "auto" },
    minWidth: { xxs: "100%", sm: 120 },
    borderColor: "grey.300",
    color: "text.primary",
  },

  nextButton: {
    width: { xxs: "100%", sm: "auto" },
    minWidth: { xxs: "100%", sm: 120 },
  },
};

