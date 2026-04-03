export const companyInfoCardStyles = {
  cardStyles: {
    width: "100%",
    bgcolor: "common.white",
    p: 2.2,
    mb: 2,
    transition: "box-shadow 0.3s ease",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    "&:hover": {
      boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
    },
  },

  lastLoginIPGrid: {
    textAlign: { xs: "left", sm: "right" },
    alignItems: { xs: "flex-start", sm: "flex-end" },
    justifyContent: { sm: "flex-start", md: "flex-end" },
  },

  countryFlagContainer: {
    display: "flex",
    gap: 1,
    flexDirection: { xs: "column", sm: "row" },
  },

  countryFlagBox: {
    display: "flex",
    alignItems: "center",
    gap: 1,
  },

  verificationChipsContainer: {
    display: "flex",
    gap: 1,
    flexDirection: { xs: "column", sm: "row" },
    alignItems: { xs: "flex-start", sm: "center" },
  },

  dividerStyles: {
    borderWidth: "1px",
    borderColor: "primary.50",
  },

  dropdownButtonStyles: {
    borderRadius: "8px",
  },

  statusChipsStack: {
    flexDirection: { xs: "column", sm: "row" },
    justifyContent: {
      xs: "flex-start",
      sm: "flex-start",
      md: "flex-end",
    },
  },

  chipWithIconContainer: {
    display: "flex",
    alignItems: "center",
    gap: 0.5,
  },

  infoIcon: {
    width: 16,
    height: 16,
    color: "grayscale.500",
  },
};

