import type { Theme } from "@mui/material/styles";
import {
  createTheme as createMuiTheme,
  responsiveFontSizes,
} from "@mui/material/styles";
import { createOptions } from "./create-options";

// interface for the theme

declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    xxs: true;
    xs: true;
    sm: true;
    md: true;
    lg: true;
    xl: true;
    xxl: true;
  }

  interface ColorRange {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
    950: string;
  }

  interface Palette {
    neutral: ColorRange;
    tertiary: ColorRange;
    grayscale: ColorRange;
    gray: ColorRange;
    light: ColorRange;
  }

  interface PaletteColor {
    lightest?: string;
    darkest?: string;
    alpha4?: string;
    alpha8?: string;
    alpha12?: string;
    alpha30?: string;
    alpha50?: string;
    50?: string;
    100?: string;
    200?: string;
    300?: string;
    400?: string;
    500?: string;
    600?: string;
    700?: string;
    800?: string;
    900?: string;
    950?: string;
  }

  interface PaletteOptions {
    neutral: ColorRange;
    tertiary: ColorRange;
    grayscale: ColorRange;
    gray: ColorRange;
    light: ColorRange;
  }

  interface TypeBackground {
    paper: string;
    default: string;
  }

  interface CommonColors {
    white: string;
    black: string;
    primaryShadow?: string;
  }

  interface TypographyVariants {
    "2xl"?: React.CSSProperties;
    XL?: React.CSSProperties;
    lg?: React.CSSProperties;
    md?: React.CSSProperties;
    sm?: React.CSSProperties;
    xs?: React.CSSProperties;
    xl?: React.CSSProperties;
    textLg?: React.CSSProperties;
    textMd?: React.CSSProperties;
    textSm?: React.CSSProperties;
    textXs?: React.CSSProperties;
    "2xlMedium"?: React.CSSProperties;
    XLMedium?: React.CSSProperties;
    lgMedium?: React.CSSProperties;
    mdMedium?: React.CSSProperties;
    smMedium?: React.CSSProperties;
    xsMedium?: React.CSSProperties;
    xlMedium?: React.CSSProperties;
    textLgMedium?: React.CSSProperties;
    textMdMedium?: React.CSSProperties;
    textSmMedium?: React.CSSProperties;
    textXsMedium?: React.CSSProperties;
    "2xlBold"?: React.CSSProperties;
    XLBold?: React.CSSProperties;
    lgBold?: React.CSSProperties;
    mdBold?: React.CSSProperties;
    smBold?: React.CSSProperties;
    xsBold?: React.CSSProperties;
    xlBold?: React.CSSProperties;
    textLgBold?: React.CSSProperties;
    textMdBold?: React.CSSProperties;
    textSmBold?: React.CSSProperties;
    textXsBold?: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    "2xl"?: React.CSSProperties;
    XL?: React.CSSProperties;
    lg?: React.CSSProperties;
    md?: React.CSSProperties;
    sm?: React.CSSProperties;
    xs?: React.CSSProperties;
    xl?: React.CSSProperties;
    textLg?: React.CSSProperties;
    textMd?: React.CSSProperties;
    textSm?: React.CSSProperties;
    textXs?: React.CSSProperties;
    "2xlMedium"?: React.CSSProperties;
    XLMedium?: React.CSSProperties;
    lgMedium?: React.CSSProperties;
    mdMedium?: React.CSSProperties;
    smMedium?: React.CSSProperties;
    xsMedium?: React.CSSProperties;
    xlMedium?: React.CSSProperties;
    textLgMedium?: React.CSSProperties;
    textMdMedium?: React.CSSProperties;
    textSmMedium?: React.CSSProperties;
    textXsMedium?: React.CSSProperties;
    "2xlBold"?: React.CSSProperties;
    XLBold?: React.CSSProperties;
    lgBold?: React.CSSProperties;
    mdBold?: React.CSSProperties;
    smBold?: React.CSSProperties;
    xsBold?: React.CSSProperties;
    xlBold?: React.CSSProperties;
    textLgBold?: React.CSSProperties;
    textMdBold?: React.CSSProperties;
    textSmBold?: React.CSSProperties;
    textXsBold?: React.CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    "2xl": true;
    XL: true;
    lg: true;
    md: true;
    sm: true;
    xs: true;
    xl: true;
    textLg: true;
    textMd: true;
    textSm: true;
    textXs: true;
    "2xlMedium": true;
    XLMedium: true;
    lgMedium: true;
    mdMedium: true;
    smMedium: true;
    xsMedium: true;
    xlMedium: true;
    textLgMedium: true;
    textMdMedium: true;
    textSmMedium: true;
    textXsMedium: true;
    "2xlBold": true;
    XLBold: true;
    lgBold: true;
    mdBold: true;
    smBold: true;
    xsBold: true;
    xlBold: true;
    textLgBold: true;
    textMdBold: true;
    textSmBold: true;
    textXsBold: true;
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    soft: true;
    secondary: true;
    secondarySoft: true;
    secondaryOutlined: true;
    error: true;
    errorSoft: true;
    errorOutlined: true;
    commonWhite: true;
  }
}

export const createTheme = (): Theme => {
  let theme = createMuiTheme(createOptions());
  // Base options available for both dark and light palette modes

  theme = responsiveFontSizes(theme);

  return theme;
};
