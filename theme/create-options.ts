import { createTheme, ThemeOptions } from "@mui/material/styles";
import { createComponents } from "./create-components";
import { createPalette } from "./create-palette";
import { createShadows } from "./create-shadows";
import { createTypography } from "./create-typography";

export const createOptions = (): ThemeOptions => {
  const palette = createPalette();
  const shadows = createShadows();
  const typography = createTypography();

  // Create a temporary theme for component creation
  const tempTheme = createTheme({
    palette,
    shadows,
    typography,
    spacing: 10,
    breakpoints: {
      values: {
        xxs: 0,
        xs: 360,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1440,
        xxl: 1760,
      },
    },
    direction: "ltr",
    shape: {
      borderRadius: 8,
    },
  });

  const components = createComponents({
    palette,
    theme: tempTheme,
    disableButtonsOnLoginAs: false,
  });

  return {
    spacing: 10,
    breakpoints: {
      values: {
        xxs: 0,
        xs: 360,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1440,
        xxl: 1760,
      },
    },
    components,
    direction: "ltr",
    shape: {
      borderRadius: 8,
    },
    typography,
    palette,
    shadows,
  };
};
