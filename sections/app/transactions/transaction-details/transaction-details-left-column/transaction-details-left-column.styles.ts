import type { SxProps, Theme } from "@mui/material";

// ---------------------------------------------------------------------------
// Card styles
// ---------------------------------------------------------------------------

export const commonCardStyles = {
  boxShadow: "none !important",
  border: "1px solid",
  borderColor: "grayscale.200",
  borderRadius: "12px",
  p: { xxs: 2, sm: 2.5 },
  bgcolor: "common.white",
} as const;

export const sectionCardSx: SxProps<Theme> = {
  border: "1px solid",
  borderColor: "grayscale.200",
  borderRadius: "12px",
  p: { xxs: 2, sm: 2.5 },
  bgcolor: "common.white",
  mb: 2,
};

export const sectionCardWithMarginTopSx: SxProps<Theme> = {
  ...sectionCardSx,
  mt: 2.5,
};

// ---------------------------------------------------------------------------
// Detail row & layout
// ---------------------------------------------------------------------------

export const detailRowSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: { xxs: "column", sm: "row" },
  justifyContent: "space-between",
  alignItems: { xxs: "flex-start", sm: "center" },
  gap: { xxs: 0.5, sm: 0 },
};

export const stackMtSx: SxProps<Theme> = { mt: 2.5 };

export const detailsTitleSx: SxProps<Theme> = {
  pb: 1,
  borderBottom: "1px solid",
  borderColor: "grayscale.200",
};

// ---------------------------------------------------------------------------
// Purpose of payment
// ---------------------------------------------------------------------------

export const purposeRowSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: 1,
  mt: 2.5,
};

// ---------------------------------------------------------------------------
// Payment method section
// ---------------------------------------------------------------------------

export const paymentMethodRootSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  flexDirection: { xxs: "column", sm: "row" },
  flexWrap: "wrap",
  gap: { xxs: 1.5, sm: 0 },
  border: "1px solid",
  borderColor: "grayscale.200",
  borderRadius: "12px",
  p: { xxs: 2, sm: 2.5 },
  bgcolor: "common.white",
};

export const transferTypeBlockSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: { xxs: "column", sm: "row" },
  alignItems: { xxs: "flex-start", sm: "center" },
  justifyContent: { xxs: "flex-start", sm: "space-between" },
  gap: { xxs: 0.5, sm: 0 },
  flex: { sm: "1 1 auto" },
  minWidth: { sm: 0 },
  width: { xxs: "100%", sm: "auto" },
  pr: { sm: 2 },
};

export const verticalDividerSx: SxProps<Theme> = {
  width: "1px",
  alignSelf: "stretch",
  bgcolor: "grayscale.200",
  display: { xs: "none", sm: "block" },
  minHeight: 24,
};

export const debitBadgeWrapperSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  px: { sm: 2 },
  width: { xxs: "100%", sm: "auto" },
};

export const debitBadgeSx: SxProps<Theme> = {
  bgcolor: "error.100",
  px: 1.5,
  py: 0.5,
};

export const currencyBlockSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  pl: { sm: 2 },
  width: { xxs: "100%", sm: "auto" },
};

// ---------------------------------------------------------------------------
// Actions section (KYT Under Review)
// ---------------------------------------------------------------------------

export const actionsSectionWrapperSx: SxProps<Theme> = { mt: 4 };

export const actionsDividerSx: SxProps<Theme> = {
  width: "100%",
  height: "1px",
  bgcolor: "grayscale.200",
  mb: 2,
};

export const complianceStatusHeaderBoxSx: SxProps<Theme> = {
  bgcolor: "grayscale.100",
  borderRadius: "8px",
  p: 1.5,
  mb: 2,
};

export const complianceStatusTitleSx: SxProps<Theme> = {
  fontWeight: 600,
  fontSize: "16px",
  lineHeight: "150%",
  letterSpacing: "-0.02em",
};

export const complianceStatusButtonsBoxSx: SxProps<Theme> = {
  borderRadius: "8px",
  p: 1.5,
  pb: 2,
  display: "flex",
  gap: 1.25,
  height: "48px",
  alignItems: "center",
  width: "100%",
  overflowX: "auto",
  overflowY: "hidden",
  flexWrap: "nowrap",
  WebkitOverflowScrolling: "touch",
  "&::-webkit-scrollbar": { height: 6 },
  "&::-webkit-scrollbar-thumb": {
    borderRadius: 3,
    bgcolor: "grayscale.300",
  },
};

export function getComplianceStatusButtonSx(isActive: boolean): SxProps<Theme> {
  return {
    textTransform: "none",
    minWidth: "auto",
    px: 2,
    py: 0.75,
    backgroundColor: isActive ? "common.white" : "transparent",
    color: isActive ? "grayscale.900" : "grayscale.500",
    fontWeight: isActive ? 700 : 400,
    borderBottom: isActive ? "2px solid" : "none",
    borderBottomColor: isActive ? "grayscale.900" : "transparent",
    borderRadius: 0,
    "&:hover": {
      backgroundColor: isActive ? "common.white" : "transparent",
      color: isActive ? "grayscale.900" : "grayscale.700",
    },
    "&.Mui-disabled": {
      color: "grayscale.400",
      backgroundColor: "transparent",
    },
  };
}

export const officialCommentSectionSx: SxProps<Theme> = { mb: 3 };

export const sectionLabelSx: SxProps<Theme> = { mb: 2 };

export const textFieldRootSx: SxProps<Theme> = {
  "& .MuiOutlinedInput-root": { borderRadius: "8px" },
};

export const textFieldDisabledSx: SxProps<Theme> = {
  "& .MuiOutlinedInput-root": { borderRadius: "8px" },
  "& .MuiOutlinedInput-root.Mui-disabled": { bgcolor: "grayscale.100" },
};

export const checkboxSx: SxProps<Theme> = {
  color: "grayscale.400",
  "&.Mui-checked": { color: "grayscale.900" },
};

export const executeButtonWrapperSx: SxProps<Theme> = {
  display: "flex",
  justifyContent: "flex-end",
};

export const executeButtonSx: SxProps<Theme> = {
  textTransform: "none",
  borderRadius: "8px",
  backgroundColor: "grayscale.900",
  color: "common.white",
  px: 3,
  py: 1,
  fontWeight: 600,
  "&:hover": { backgroundColor: "grayscale.800" },
};

// ---------------------------------------------------------------------------
// Rejected / Failed section
// ---------------------------------------------------------------------------

export const rejectedComplianceHeaderSx: SxProps<Theme> = { mb: 2 };

export const rejectedCommentLabelSx: SxProps<Theme> = { fontWeight: 600, mb: 2 };

// ---------------------------------------------------------------------------
// Completed / Processing section
// ---------------------------------------------------------------------------

export const completedStatusHeaderSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  mb: 2,
};

export const completedStatusTitleSx: SxProps<Theme> = { fontWeight: 600 };

export const completedCommentLabelSx: SxProps<Theme> = { fontWeight: 600, mb: 2 };
