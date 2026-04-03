import type { SxProps, Theme } from "@mui/material";

export const commonPickerStyles: SxProps<Theme> = {
    "& .MuiInputBase-root": {
        bgcolor: "transparent",
        borderRadius: "8px",
        fontSize: { xs: "14px", sm: "16px" },
        height: { xs: "36px", sm: "40px" },
        "& fieldset": { border: "none" },
    },
    "& .MuiInputBase-input": {
        borderRadius: "8px",
        fontSize: { xs: "14px", sm: "16px" },
        height: { xs: "36px", sm: "40px" },
        paddingY: 0,
    },
    "& .MuiOutlinedInput-root": {
        "& fieldset": { border: "none" },
        "&:hover fieldset": { border: "none" },
        "&.Mui-focused fieldset": { border: "none" },
    },
};

export const getTextFieldStyles = (isViewMode: boolean): SxProps<Theme> => ({
    "& input": {
        ...(isViewMode ? { bgcolor: "grayscale.200" } : { bgcolor: "transparent" }),
        borderRadius: "8px",
        fontSize: { xs: "14px", sm: "16px" },
        height: { xs: "36px", sm: "40px" },
        paddingY: 0,
    },
});

export const getSelectStyles = (isViewMode: boolean): SxProps<Theme> => ({
    "& .MuiInputBase-root": {
        ...(isViewMode ? { bgcolor: "grayscale.200" } : { bgcolor: "transparent" }),
        borderRadius: "8px",
        fontSize: { xs: "14px", sm: "16px" },
        height: { xs: "36px", sm: "40px" },
        "& fieldset": {
            border: "none",
        },
    },
    "& .MuiOutlinedInput-root": {
        "& fieldset": {
            border: "none",
        },
        "&:hover fieldset": {
            border: "none",
        },
        "&.Mui-focused fieldset": {
            border: "none",
        },
    },
});

export const accountCardStyles: SxProps<Theme> = {
    bgcolor: "common.white",
    border: "1px solid",
    borderRadius: "10px",
    padding: "10px",
    borderColor: "grayscale.300",
    minWidth: 0,
    overflow: "hidden",
};

export const paymentSummaryBoxStyles: SxProps<Theme> = {
    bgcolor: "grayscale.200",
    borderRadius: "8px",
    p: { xs: 1.5, sm: 2 },
};

export const scheduleBoxStyles: SxProps<Theme> = {
    border: "1px solid",
    borderColor: "grayscale.300",
    borderRadius: "16px",
    p: { xs: 1.5, sm: 2 },
};

export const viewModeFieldBoxStyles: SxProps<Theme> = {
    bgcolor: "grayscale.200",
    borderRadius: "8px",
    fontSize: { xs: "14px", sm: "16px" },
    height: { xs: "36px", sm: "40px" },
    display: "flex",
    alignItems: "center",
    px: { xs: 1.5, sm: 2 },
    border: "none",
    mt: 0.5,
    justifyContent: "space-between",
};

export const getFrequencyButtonStyles = (isSelected: boolean, isViewMode: boolean): SxProps<Theme> => ({
    borderRadius: "9px",
    border: "1px solid",
    borderColor: isViewMode
        ? "transparent"
        : isSelected
            ? "success.main"
            : "grayscale.300",
    bgcolor: isSelected ? "success.100" : "common.white",
    color: isSelected ? "success.main" : "grayscale.500",
    fontWeight: 600,
    fontSize: { xs: "12px", sm: "14px" },
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: isViewMode ? "default" : "pointer",
    p: { xs: "6px 12px", sm: "6px 16px" },
    flex: { xs: "1 1 auto", sm: "0 0 auto" },
    minWidth: { xs: "auto", sm: "60px" },
});

export const frequencyContainerStyles: SxProps<Theme> = {
    display: "flex",
    gap: { xs: 0.75, sm: 1 },
    mt: { xs: 0, sm: 1 },
    flexWrap: "wrap",
    width: { xs: "100%", sm: "auto" },
};

export const acceptButtonStyles: SxProps<Theme> = {
    bgcolor: "grayscale.900",
    color: "common.white",
    "&:hover": {
        bgcolor: "grayscale.800",
    },
    flex: 1,
};

export const modalContentStyles: SxProps<Theme> = {
    display: "flex",
    flexDirection: "column",
    gap: { xs: 1.5, sm: 2 },
};

export const frequencyLabelContainerStyles: SxProps<Theme> = {
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", sm: "center" },
    gap: { xs: 1.5, sm: 0 },
    my: { xs: 1.5, sm: 1 },
};

export const dateRangeContainerStyles: SxProps<Theme> = {
    direction: { xs: "column", sm: "row" },
    spacing: { xs: 1.5, sm: 2 },
    alignItems: { xs: "stretch", sm: "flex-start" },
};

export const dateFieldContainerStyles: SxProps<Theme> = {
    flex: 1,
    width: { xs: "100%", sm: "auto" },
    display: "flex",
    flexDirection: "column",
};

export const viewModeDateFieldStyles: SxProps<Theme> = {
    bgcolor: "grayscale.200",
    borderRadius: "8px",
    fontSize: { xs: "14px", sm: "16px" },
    height: { xs: "36px", sm: "40px" },
    display: "flex",
    alignItems: "center",
    px: { xs: 1.5, sm: 2 },
    border: "1px solid",
    borderColor: "grayscale.200",
    justifyContent: "space-between",
    mt: 0.5,
};

