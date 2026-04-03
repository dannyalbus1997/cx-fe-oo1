import { styled } from "@mui/material";

export const StyledDateRangePicker = styled("div")(({ theme }) => ({
  "& .rdrDateDisplayWrapper": {
    display: "none",
  },
  "& .rdrDateRangeWrapper .rdrNextPrevButton.rdrPrevButton": {
    boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
    backgroundColor: theme.palette.common.white,
    "&:hover": {
      backgroundColor: theme.palette.common.white,
      boxShadow: theme.shadows[1],
    },
  },
  "& .rdrDateRangeWrapper .rdrNextPrevButton": {
    color: theme.palette.primary.main,
    backgroundColor: theme.palette.common.white,
    boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
    "&:hover": {
      backgroundColor: theme.palette.common.white,
      boxShadow: theme.shadows[1],
    },
  },
  "& .rdrMonthPicker": {
    background: "unset",
    backgroundColor: theme.palette.common.white,
  },
  "& .rdrMonthAndYearPickers select": {
    background: "unset",
    fontSize: "16px",
    color: theme.palette?.grey[700],
    borderRadius: "8px",
    fontWeight: 500,
    border: "1px solid",
    borderColor: theme.palette.grey[300],
    "&:hover": {
      backgroundColor: theme.palette.common.white,
      boxShadow: theme.shadows[1],
      color: theme.palette?.grey[400],
      borderRadius: "8px",
    },
  },
  "& .rdrDay": {
    border: "none !important",
    borderRadius: "8px",
    boxShadow: "none",

    "&:hover": {
      backgroundColor: theme.palette.common.white,
      boxShadow: theme.shadows[1],
      color: theme.palette?.primary?.dark,
      border: "none !important",
      borderRadius: "8px",
    },
    "&.rdrDayActive": {
      boxShadow: "none !important",
      backgroundColor: theme.palette.primary.light,
      color: theme.palette.primary.contrastText,
      border: "none !important",
      borderRadius: "8px",
    },
    "&:focus": {
      border: "none !important",
    },
  },
  "& .rdrDay .rdrDayWeekend.rdrDayEndOfWeek.rdrDayHovered": {
    border: "unset",
    width: "36px",
    height: "36px",
  },
  "& .rdrDayStartPreview.rdrDayEndPreview": {
    border: "unset",
  },
  "& .rdrStartEdge.rdrEndEdge": {
    border: "unset",
    margin: "unset",
    height: "2.5rem",
    width: "2.78rem",
    position: "absolute",
    top: "6px",
    left: "7px",
    borderRadius: "8px",
  },
  "& .rdrDay rdrDayToday": {
    textDecoration: "none",
  },
  "& .rdrDayToday .rdrDayNumber span:after": {
    background: "black !important",
  },
  "& .rdrWeekDay": {
    color: theme?.palette?.grey[400],
    fontSize: "1rem",
  },
}));
