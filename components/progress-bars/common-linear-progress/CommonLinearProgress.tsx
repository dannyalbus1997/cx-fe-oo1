"use client";
import { LinearProgress } from "@mui/material";
import { CustomTypography } from "@root/components/custom-typography";
import { BoxLayout } from "@root/components/layouts";
import { LINEAR_PROGRESS_VARIANTS, pxToRem } from "@shared/utils";

export const CommonLinearProgress = (props: any) => {
  const {
    variant = LINEAR_PROGRESS_VARIANTS?.IN_DETERMINATE,
    backgroundBarColor = "primary.100",
    progressBarColor = "primary.800",
    width = variant === LINEAR_PROGRESS_VARIANTS?.DETERMINATE
      ? "100%"
      : pxToRem(70),
    height = pxToRem(5),
    customStyles,
    progressBarLabel = `linear-progress-bar-${variant}`,
    showLabel = false,
    value = 0,
    totalValue = 100,
    labelColor = "text.secondary",
  } = props;

  const progressValue = totalValue > 0 ? (value / totalValue) * 100 : 0;

  const progressBarStyles = {
    width,
    borderRadius: 3,
    height,
    "&.MuiLinearProgress-root": { backgroundColor: backgroundBarColor },
    "& .MuiLinearProgress-bar": {
      backgroundColor: progressBarColor,
      borderRadius: 3,
    },
    ...customStyles,
  };

  if (showLabel) {
    return (
      <BoxLayout
        customStyles={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        <LinearProgress
          aria-label={progressBarLabel}
          variant="determinate"
          value={progressValue}
          sx={{ flex: 1, ...progressBarStyles }}
        />
        <CustomTypography
          variant="body2"
          sx={{ color: labelColor, minWidth: "fit-content" }}
        >
          {value}/{totalValue}
        </CustomTypography>
      </BoxLayout>
    );
  }

  return (
    <LinearProgress
      aria-label={progressBarLabel}
      variant={variant}
      value={progressValue}
      sx={progressBarStyles}
    />
  );
};
