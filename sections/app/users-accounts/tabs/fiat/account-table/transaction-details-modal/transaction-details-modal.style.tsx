export const transactionDetailsModalStyles = {
  detailRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 0.8,
  },
  
  transactionSummaryBox: (isReceived: boolean) => ({
    backgroundColor: isReceived ? "success.50" : "error.50",
    borderRadius: 3,
    p: 2,
    mb: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
  }),

  iconContainer: (isReceived: boolean) => ({
    width: 36,
    height: 36,
    borderRadius: "50%",
    backgroundColor: isReceived ? "success.main" : "error.main",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  }),

  arrowIcon: (isReceived: boolean) => ({
    color: "white",
    fontSize: 24,
    transform: isReceived ? "rotate(40deg)" : "rotate(220deg)",
  }),

  transactionInfoBox: {
    backgroundColor: "grayscale.50",
    borderRadius: "12px",
    p: 2,
    mb: 2,
  },

  statusRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  statusLabel: {
    color: "grayscale.600",
    fontWeight: 500,
  },

  statusValue: (statusColor: string) => ({
    color: statusColor,
    fontWeight: 600,
    textTransform: "capitalize",
  }),

  detailsSection: (showImportantMessage: boolean) => ({
    p: 1,
    mb: showImportantMessage ? 2 : 1,
  }),

  detailsTitle: {
    mb: 1,
  },

  importantMessageBox: {
    border: "1px solid",
    borderColor: "error.main",
    borderRadius: "12px",
    p: 2,
    backgroundColor: "error.50",
    display: "flex",
    gap: 1.5,
    alignItems: "flex-start",
  },

  infoIcon: {
    color: "error.main",
    fontSize: 20,
    mt: 0.5,
    flexShrink: 0,
  },

  importantMessageContent: {
    display: "flex",
    flexDirection: "column",
    gap: 0.5,
  },

  uploadLink: {
    cursor: "pointer",
    "&:hover": {
      color: "info.dark",
    },
  },

  acceptButton: {
    backgroundColor: "grayscale.800",
    "&:hover": { backgroundColor: "grayscale.900" },
  },
};

