export const accountDetailsStyles = {
  card: {
    height: "100%",
  },
  headerContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: { xxs: "column", sm: "row" },
    gap: { xxs: 2, sm: 0 },
  },
  currencyChipContainer: {
    display: "flex",
    gap: 1,
    alignItems: "center",
  },
  makePaymentButton: {
    width: { xs: "100%", sm: "auto" },
  },
  detailsContainer: {
    mt: 2,
    p: 1.25,
    border: "1px solid",
    borderRadius: "10px",
    borderColor: "grayscale.300",
  },
  detailItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 1,
    mt: 1,
    flexWrap: "wrap",
  },
};

