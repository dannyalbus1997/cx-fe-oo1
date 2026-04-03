import React from "react";
import { Chip, SxProps } from "@mui/material";

interface ChipStatusPropsI {
  label: string | any;
  variant?: "filled" | "outlined";
  type?: "default" | "success" | "warning" | "error" | "info" | "inherit";
  size?: "small" | "medium";
  disabled?: boolean;
  sx?: SxProps;
  shape?: "pill" | "rounded" | "square" | "corenerRounded" | "fullRounded";
  isCapital?: boolean;
  backgroundColor?: string;
  textColor?: string;
}

const colorMap = {
  default: { background: "primary.main", text: "common.white" },
  success: { background: "success.100", text: "success.500" },
  warning: { background: "warning.50", text: "warning.500" },
  error: { background: "error.100", text: "error.500" },
  info: { background: "info.100", text: "info.500" },
  inherit: { background: "light.50", text: "light.500" },
};

const borderRadiusMap: any = {
  pill: "4px",
  rounded: 1,
  square: 0.5,
  corenerRounded: "7px",
  fullRounded: "17px",
};

const ChipStatus: React.FC<ChipStatusPropsI> = ({
  label,
  variant = "filled",
  type = "default",
  size = "medium",
  disabled = false,
  shape = "pill",
  isCapital = false,
  backgroundColor,
  textColor,
  sx,
}: ChipStatusPropsI) => {
  const resolvedColors = colorMap[type || "default"];

  // Use custom colors if provided, otherwise fall back to type-based colors
  const finalBackgroundColor = backgroundColor || resolvedColors.background;
  const finalTextColor = textColor || resolvedColors.text;

  return (
    <Chip
      label={label}
      variant={variant}
      size={size}
      disabled={disabled}
      sx={{
        backgroundColor: finalBackgroundColor,
        color: finalTextColor,
        borderRadius: borderRadiusMap?.[shape],
        fontWeight: shape === "rounded" ? 700 : 600,
        textTransform: isCapital ? "capitalize" : "none",
        ...sx,
      }}
    />
  );
};
export default ChipStatus;
