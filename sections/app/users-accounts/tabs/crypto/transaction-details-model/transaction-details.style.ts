export const transactionDetailsStyles = {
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
    textTransform: "capitalize" as const,
  }),

  detailsSection: {
    p: 1,
    mb: 1,
  },

  detailsTitle: {
    mb: 1,
  },

  acceptButton: {
    backgroundColor: "grayscale.800",
    "&:hover": { backgroundColor: "grayscale.900" },
  },
};
