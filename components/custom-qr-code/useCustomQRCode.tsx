"use client";

import { useTheme } from "@mui/material";
import { getThemeColor } from "@shared/utils";
import { useQRCode } from "next-qrcode";

export const useCustomQRCode = (props: any) => {
  const { darkColor = "common.black", lightColor = "common.white" } = props;
  const theme = useTheme();
  const { Canvas } = useQRCode();

  const dark = getThemeColor(theme, darkColor);
  const light = getThemeColor(theme, lightColor);

  return {
    Canvas,
    dark,
    light,
  };
};
