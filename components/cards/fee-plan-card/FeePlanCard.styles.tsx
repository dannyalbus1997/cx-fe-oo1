export const commonFeeCardStyles = {
  mainCardStyles: {
    padding: "20px",
    borderRadius: "16px",
    border: "1px solid",
    borderColor: "grayscale.300",
    backgroundColor: "common.white",
    boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
  },
  rowStyles: {
    mb: 2,
    "&:last-of-type": {
      mb: 0,
    },
  },
  labelStyles: {
    color: "grayscale.500",
  },
  valueStyles: {
    color: "grayscale.700",
  },
  feeRowStyles: {
    mt: 2,
  },
  feeLabelStyles: {
    color: "grayscale.700",
    fontWeight: 600,
  },
  feeInputStyles: {
    "& .MuiInputBase-root": {
      backgroundColor: "common.white",
      border: "1px solid",
      borderColor: "grayscale.300",
      borderRadius: "8px",
    },
    "& .MuiInputBase-input": {
      color: "grayscale.500",
      "&::placeholder": {
        color: "grayscale.400",
        opacity: 1,
      },
    },
  },
};
