import React from "react";
import { alpha } from "@mui/system/colorManipulator";
import { backdropClasses } from "@mui/material/Backdrop";
import { filledInputClasses } from "@mui/material/FilledInput";
import { inputLabelClasses } from "@mui/material/InputLabel";
import { outlinedInputClasses } from "@mui/material/OutlinedInput";
import { paperClasses } from "@mui/material/Paper";
import { tableCellClasses } from "@mui/material/TableCell";
import { common } from "@mui/material/colors";
import type { Components, Theme } from "@mui/material/styles";
import type { PaletteColor, PaletteOptions } from "@mui/material/styles";

interface Config {
  palette: PaletteOptions;
  theme: Theme;
  disableButtonsOnLoginAs?: boolean;
}
export const createComponents = ({
  palette,
  theme,
  disableButtonsOnLoginAs,
}: Config): Components => {
  return {
    MuiAvatar: {
      styleOverrides: {
        root: {
          backgroundColor: palette.neutral[200],
          color: common.black,
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: 0,
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          [`&:not(.${backdropClasses.invisible})`]: {
            backgroundColor: alpha(palette.neutral[900], 0.75),
          },
        },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          
        },
      },
    },
    MuiButton: {
      variants: [
        // Soft/Ghost variant - Semi-transparent primary
        {
          props: { variant: "soft" },
          style: {
            backgroundColor: alpha(
              (palette.primary as PaletteColor)?.main || palette.grayscale[900],
              0.1,
            ),
            color:
              (palette.primary as PaletteColor)?.main || palette.grayscale[900],
            "&:hover": {
              backgroundColor: alpha(
                (palette.primary as PaletteColor)?.main ||
                  palette.grayscale[900],
                0.2,
              ),
            },
          },
        },
        // common white variant
        {
          props: { variant: "commonWhite" },
          style: {
            backgroundColor: common.white,
            border: `1px solid ${palette.grayscale[300]}`,
            color: palette.grayscale[900],
            "&:hover": {
              backgroundColor: common.white,
            },
          },
        },
        // secondary variant - Using secondary color (purple/indigo) from palette
        {
          props: { variant: "secondary" },
          style: {
            backgroundColor:
              (palette.secondary as PaletteColor & { 800: string })[800] ||
              (palette.secondary as PaletteColor).main,
            color: common.white,
            "&:hover": {
              backgroundColor:
                (palette.secondary as PaletteColor & { 900: string })[900] ||
                (palette.secondary as PaletteColor).dark,
            },
          },
        },
        // secondary Soft variant - Light purple background
        {
          props: { variant: "secondarySoft" },
          style: {
            backgroundColor: alpha(
              (palette.secondary as PaletteColor & { 600: string })[600] ||
                (palette.secondary as PaletteColor).main,
              0.1,
            ),
            color:
              (palette.secondary as PaletteColor & { 800: string })[800] ||
              (palette.secondary as PaletteColor).main,

            "&:hover": {
              backgroundColor: alpha(
                (palette.secondary as PaletteColor & { 600: string })[600] ||
                  (palette.secondary as PaletteColor).main,
                0.2,
              ),
            },
          },
        },
        {
          props: { variant: "secondaryOutlined" },
          style: {
            backgroundColor: "transparent",
            color:
              (palette.secondary as PaletteColor & { 800: string })[800] ||
              (palette.secondary as PaletteColor).main,
            border: `1px solid ${(palette.secondary as PaletteColor & { 800: string })[800] || (palette.secondary as PaletteColor).main}`,

            "&:hover": {
              backgroundColor: alpha(
                (palette.secondary as PaletteColor & { 800: string })[800] ||
                  (palette.secondary as PaletteColor).main,
                0.08,
              ),
              borderColor:
                (palette.secondary as PaletteColor & { 900: string })[900] ||
                (palette.secondary as PaletteColor).dark,
            },
          },
        },
        // Error/Danger variant - Red color from palette
        {
          props: { variant: "error" },
          style: {
            backgroundColor:
              (palette.error as PaletteColor & { 500: string })[500] ||
              (palette.error as PaletteColor).main,
            color: common.white,

            "&:hover": {
              backgroundColor:
                (palette.error as PaletteColor & { 600: string })[600] ||
                (palette.error as PaletteColor).dark,
            },
          },
        },
        // Error Soft variant - Light red background
        {
          props: { variant: "errorSoft" },
          style: {
            backgroundColor: alpha(
              (palette.error as PaletteColor & { 500: string })[500] ||
                (palette.error as PaletteColor).main,
              0.1,
            ),
            color:
              (palette.error as PaletteColor & { 500: string })[500] ||
              (palette.error as PaletteColor).main,

            "&:hover": {
              backgroundColor: alpha(
                (palette.error as PaletteColor & { 500: string })[500] ||
                  (palette.error as PaletteColor).main,
                0.2,
              ),
            },
          },
        },
        {
          props: { variant: "errorOutlined" },
          style: {
            backgroundColor: "transparent",
            color:
              (palette.error as PaletteColor & { 500: string })[500] ||
              (palette.error as PaletteColor).main,
            border: `1px solid ${(palette.error as PaletteColor & { 500: string })[500] || (palette.error as PaletteColor).main}`,

            "&:hover": {
              backgroundColor: alpha(
                (palette.error as PaletteColor & { 500: string })[500] ||
                  (palette.error as PaletteColor).main,
                0.08,
              ),
              borderColor:
                (palette.error as PaletteColor & { 600: string })[600] ||
                (palette.error as PaletteColor).dark,
            },
          },
        },
      ],
      styleOverrides: {
        root: ({ ownerState }: { ownerState: any }) => {
          return {
            borderRadius: "8px",
            textTransform: "none",
            color: palette.grayscale[900],
            ...(ownerState.variant === "contained" && {
              backgroundColor: palette.grayscale[900],
              color: common.white,
              "&:hover": {
                backgroundColor: palette.grayscale[800],
              },
            }),
            ...(ownerState.variant === "outlined" && {
              backgroundColor: common.white,
              color: palette.grayscale[900],
              border: `1px solid ${palette.grayscale[300]}`,
              "&:hover": {
                backgroundColor: common.white,
              },
            }),

            "&.Mui-disabled": {
              backgroundColor: palette.grayscale[900],
              color: common.white,
              opacity: 0.7,
            },

            ...(disableButtonsOnLoginAs && ownerState.variant === "contained"
              ? {
                  color: "rgba(16, 24, 40, 0.38) !important",
                  background: `${palette.grayscale[900]} !important`,
                  pointerEvents: "none",
                  backgroundColor: "rgba(16, 24, 40, 0.12) !important",
                  boxShadow: "none",
                }
              : ownerState.variant === "outlined" &&
                ownerState.className?.includes("operation") && {
                  color: "rgba(16, 24, 40, 0.38) !important",
                  border: "1px solid rgba(16, 24, 40, 0.12) !important",
                  pointerEvents: "none",
                  boxShadow: "none",
                }),
          };
        },
        sizeSmall: {
          padding: "8px 12px",
        },
        sizeMedium: {
          padding: "10px 20px",
        },
        sizeLarge: {
          padding: "12px 20px",
        },
        textSizeSmall: {
          padding: "8px 12px",
        },
        textSizeMedium: {
          padding: "10px 20px",
        },
        textSizeLarge: {
          padding: "12px 20px",
        },
      },
    },
    MuiLoadingButton: {
      variants: [
        // Soft/Ghost variant - Semi-transparent primary
        {
          props: { variant: "soft" },
          style: {
            backgroundColor: alpha(
              (palette.primary as PaletteColor)?.main || palette.grayscale[900],
              0.1,
            ),
            color:
              (palette.primary as PaletteColor)?.main || palette.grayscale[900],
            "&:hover": {
              backgroundColor: alpha(
                (palette.primary as PaletteColor)?.main ||
                  palette.grayscale[900],
                0.2,
              ),
            },
          },
        },
        // common white variant
        {
          props: { variant: "commonWhite" },
          style: {
            backgroundColor: common.white,
            border: `1px solid ${palette.grayscale[300]}`,
            color: palette.grayscale[900],
            "&:hover": {
              backgroundColor: common.white,
            },
          },
        },
        // secondary variant - Using secondary color (purple/indigo) from palette
        {
          props: { variant: "secondary" },
          style: {
            backgroundColor:
              (palette.secondary as PaletteColor & { 800: string })[800] ||
              (palette.secondary as PaletteColor).main,
            color: common.white,
            "&:hover": {
              backgroundColor:
                (palette.secondary as PaletteColor & { 900: string })[900] ||
                (palette.secondary as PaletteColor).dark,
            },
          },
        },
        // secondary Soft variant - Light purple background
        {
          props: { variant: "secondarySoft" },
          style: {
            backgroundColor: alpha(
              (palette.secondary as PaletteColor & { 600: string })[600] ||
                (palette.secondary as PaletteColor).main,
              0.1,
            ),
            color:
              (palette.secondary as PaletteColor & { 800: string })[800] ||
              (palette.secondary as PaletteColor).main,

            "&:hover": {
              backgroundColor: alpha(
                (palette.secondary as PaletteColor & { 600: string })[600] ||
                  (palette.secondary as PaletteColor).main,
                0.2,
              ),
            },
          },
        },
        {
          props: { variant: "secondaryOutlined" },
          style: {
            backgroundColor: "transparent",
            color:
              (palette.secondary as PaletteColor & { 800: string })[800] ||
              (palette.secondary as PaletteColor).main,
            border: `1px solid ${(palette.secondary as PaletteColor & { 800: string })[800] || (palette.secondary as PaletteColor).main}`,

            "&:hover": {
              backgroundColor: alpha(
                (palette.secondary as PaletteColor & { 800: string })[800] ||
                  (palette.secondary as PaletteColor).main,
                0.08,
              ),
              borderColor:
                (palette.secondary as PaletteColor & { 900: string })[900] ||
                (palette.secondary as PaletteColor).dark,
            },
          },
        },
        // Error/Danger variant - Red color from palette
        {
          props: { variant: "error" },
          style: {
            backgroundColor:
              (palette.error as PaletteColor & { 500: string })[500] ||
              (palette.error as PaletteColor).main,
            color: common.white,

            "&:hover": {
              backgroundColor:
                (palette.error as PaletteColor & { 600: string })[600] ||
                (palette.error as PaletteColor).dark,
            },
          },
        },
        // Error Soft variant - Light red background
        {
          props: { variant: "errorSoft" },
          style: {
            backgroundColor: alpha(
              (palette.error as PaletteColor & { 500: string })[500] ||
                (palette.error as PaletteColor).main,
              0.1,
            ),
            color:
              (palette.error as PaletteColor & { 500: string })[500] ||
              (palette.error as PaletteColor).main,

            "&:hover": {
              backgroundColor: alpha(
                (palette.error as PaletteColor & { 500: string })[500] ||
                  (palette.error as PaletteColor).main,
                0.2,
              ),
            },
          },
        },
        {
          props: { variant: "errorOutlined" },
          style: {
            backgroundColor: "transparent",
            color:
              (palette.error as PaletteColor & { 500: string })[500] ||
              (palette.error as PaletteColor).main,
            border: `1px solid ${(palette.error as PaletteColor & { 500: string })[500] || (palette.error as PaletteColor).main}`,

            "&:hover": {
              backgroundColor: alpha(
                (palette.error as PaletteColor & { 500: string })[500] ||
                  (palette.error as PaletteColor).main,
                0.08,
              ),
              borderColor:
                (palette.error as PaletteColor & { 600: string })[600] ||
                (palette.error as PaletteColor).dark,
            },
          },
        },
      ],
      styleOverrides: {
        root: ({ ownerState }: { ownerState: any }) => {
          return {
            borderRadius: "8px",
            textTransform: "none",
            color: palette.grayscale[900],
            ...(ownerState.variant === "contained" && {
              backgroundColor: palette.grayscale[900],
              color: common.white,
              "&:hover": {
                backgroundColor: palette.grayscale[800],
              },
            }),
            ...(ownerState.variant === "outlined" && {
              backgroundColor: common.white,
              color: palette.grayscale[900],
              border: `1px solid ${palette.grayscale[300]}`,
              "&:hover": {
                backgroundColor: common.white,
              },
            }),

            ...(disableButtonsOnLoginAs && ownerState.variant === "contained"
              ? {
                  color: "rgba(16, 24, 40, 0.38) !important",
                  background: `${palette.grayscale[900]} !important`,
                  pointerEvents: "none",
                  backgroundColor: "rgba(16, 24, 40, 0.12) !important",
                  boxShadow: "none",
                }
              : ownerState.variant === "outlined" &&
                ownerState.className?.includes("operation") && {
                  color: "rgba(16, 24, 40, 0.38) !important",
                  border: "1px solid rgba(16, 24, 40, 0.12) !important",
                  pointerEvents: "none",
                  boxShadow: "none",
                }),
          };
        },
        sizeSmall: {
          padding: "8px 12px",
        },
        sizeMedium: {
          padding: "10px 20px",
        },
        sizeLarge: {
          padding: "12px 20px",
        },
        textSizeSmall: {
          padding: "8px 12px",
        },
        textSizeMedium: {
          padding: "10px 20px",
        },
        textSizeLarge: {
          padding: "12px 20px",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          [`&.${paperClasses.elevation1}`]: {
            boxShadow:
              "0px 5px 22px rgba(0, 0, 0, 0.04), 0px 0px 0px 0.5px rgba(0, 0, 0, 0.03)",
          },
          border: `1px solid ${palette.neutral[100]}`,
          borderRadius: 10,
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: "32px 24px",
          "&:last-child": {
            paddingBottom: "32px",
          },
        },
      },
    },
    MuiCardHeader: {
      defaultProps: {
        titleTypographyProps: {
          variant: "h6",
        },
        subheaderTypographyProps: {
          variant: "body2",
        },
      },
      styleOverrides: {
        root: {
          padding: "32px 24px 16px",
        },
      },
    },
    MuiCheckbox: {
      defaultProps: {
        checkedIcon: React.createElement(
          "svg",
          {
            fill: "none",
            height: "24",
            viewBox: "0 0 24 24",
            width: "24",
            xmlns: "http://www.w3.org/2000/svg",
          },
          React.createElement("path", {
            clipRule: "evenodd",
            d: "M9 3.5C5.68629 3.5 3 6.18629 3 9.5V15.5C3 18.8137 5.68629 21.5 9 21.5H15C18.3137 21.5 21 18.8137 21 15.5V9.5C21 6.18629 18.3137 3.5 15 3.5H9ZM16.7179 10.1961C17.1024 9.79966 17.0926 9.16657 16.6961 8.7821C16.2997 8.39763 15.6666 8.40737 15.2821 8.80385L10.6667 13.5635L8.7179 11.5539C8.33343 11.1574 7.70034 11.1476 7.30385 11.5321C6.90737 11.9166 6.89763 12.5497 7.2821 12.9461L9.94877 15.6961C10.1371 15.8904 10.3961 16 10.6667 16C10.9372 16 11.1962 15.8904 11.3846 15.6961L16.7179 10.1961Z",
            fill: "currentColor",
            fillRule: "evenodd",
          }),
        ),
        color: "primary",
        icon: React.createElement(
          "svg",
          {
            fill: "none",
            height: "24",
            viewBox: "0 0 24 24",
            width: "24",
            xmlns: "http://www.w3.org/2000/svg",
          },
          React.createElement("rect", {
            height: "16",
            rx: "5",
            stroke: theme.palette.grey[300],
            strokeWidth: "2",
            width: "16",
            x: "4",
            y: "4.5",
          }),
        ),
        indeterminateIcon: React.createElement(
          "svg",
          {
            fill: "none",
            height: "24",
            viewBox: "0 0 24 24",
            width: "24",
            xmlns: "http://www.w3.org/2000/svg",
          },
          React.createElement("path", {
            clipRule: "evenodd",
            d: "M9 5.5H15C17.2091 5.5 19 7.29086 19 9.5V15.5C19 17.7091 17.2091 19.5 15 19.5H9C6.79086 19.5 5 17.7091 5 15.5V9.5C5 7.29086 6.79086 5.5 9 5.5ZM3 9.5C3 6.18629 5.68629 3.5 9 3.5H15C18.3137 3.5 21 6.18629 21 9.5V15.5C21 18.8137 18.3137 21.5 15 21.5H9C5.68629 21.5 3 18.8137 3 15.5V9.5ZM8 11.5C7.44772 11.5 7 11.9477 7 12.5C7 13.0523 7.44772 13.5 8 13.5H16C16.5523 13.5 17 13.0523 17 12.5C17 11.9477 16.5523 11.5 16 11.5H8Z",
            fill: "currentColor",
            fillRule: "evenodd",
          }),
        ),
      },
    },
    MuiChip: {
      styleOverrides: {
        icon: {
          color: palette.action!.active,
        },
        root: {
          borderColor: palette.grayscale[300],
          backgroundColor: palette.grayscale[300],
          color: palette.text?.primary,
          fontWeight: 500,
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        "*": {
          boxSizing: "border-box",
        },
        html: {
          MozOsxFontSmoothing: "grayscale",
          WebkitFontSmoothing: "antialiased",
          display: "flex",
          flexDirection: "column",
          minHeight: "100%",
          width: "100%",
          fontSize: "62.5%",
        },
        body: {
          display: "flex",
          flex: "1 1 auto",
          flexDirection: "column",
          minHeight: "100%",
          width: "100%",
        },
        "#root, #__next": {
          display: "flex",
          flex: "1 1 auto",
          flexDirection: "column",
          height: "100%",
          width: "100%",
        },
        "#nprogress": {
          pointerEvents: "none",
        },
        "#nprogress .bar": {
          backgroundColor: (palette.primary as PaletteColor).main,
          height: 3,
          left: 0,
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 2000,
        },
        ".slick-dots li button": {
          "&:before": {
            fontSize: 10,
            color: (palette.primary as PaletteColor).main,
          },
        },
        ".slick-dots li.slick-active button": {
          "&:before": {
            color: (palette.primary as PaletteColor).main,
          },
        },
        // Print styles - hide non-print areas and show only print areas
        "@media print": {
          ".non-print-area": {
            display: "none !important",
          },
          ".print-area": {
            display: "block !important",
            width: "100% !important",
            margin: "0 !important",
            padding: "0 !important",
            position: "static !important",
          },
          body: {
            backgroundColor: "white !important",
            WebkitPrintColorAdjust: "exact",
            printColorAdjust: "exact",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        sizeSmall: {
          padding: 4,
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        input: {
          "&::placeholder": {
            color: palette.text!.secondary,
            opacity: 1,
          },
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        input: {
          fontSize: 14,
          fontWeight: 500,
          lineHeight: "24px",
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
          borderRadius: 8,
          borderStyle: "solid",
          borderWidth: 1,
          borderColor: palette.neutral[200],
          overflow: "hidden",
          transition: theme.transitions.create(["border-color", "box-shadow"]),
          "&:before": {
            display: "none",
          },
          "&:after": {
            display: "none",
          },
          "&:hover": {
            backgroundColor: palette.action!.hover,
          },
          [`&.${filledInputClasses.disabled}`]: {
            backgroundColor: "transparent",
          },
          [`&.${filledInputClasses.focused}`]: {
            backgroundColor: "transparent",
            borderColor: (palette.primary as PaletteColor).main,
            boxShadow: `${(palette.primary as PaletteColor).main} 0 0 0 2px`,
          },
          [`&.${filledInputClasses.error}`]: {
            borderColor: (palette.error as PaletteColor).main,
            boxShadow: `${(palette.error as PaletteColor).main} 0 0 0 2px`,
          },
        },
        input: {
          fontSize: 14,
          fontWeight: 500,
          lineHeight: "24px",
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          color: palette.neutral[700],
          fontSize: 14,
          fontWeight: 500,
          [`&.${inputLabelClasses.filled}`]: {
            transform: "translate(12px, 18px) scale(1)",
          },
          [`&.${inputLabelClasses.shrink}`]: {
            [`&.${inputLabelClasses.standard}`]: {
              transform: "translate(0, -1.5px) scale(0.85)",
            },
            [`&.${inputLabelClasses.filled}`]: {
              transform: "translate(12px, 6px) scale(0.85)",
            },
            [`&.${inputLabelClasses.outlined}`]: {
              transform: "translate(14px, -9px) scale(0.85)",
            },
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 3,
          overflow: "hidden",
        },
      },
    },
    MuiLink: {
      defaultProps: {
        underline: "hover",
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          marginRight: "16px",
          minWidth: "unset",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiPopover: {
      defaultProps: {
        elevation: 16,
      },
    },
    MuiRadio: {
      defaultProps: {
        color: "primary",
        icon: React.createElement(
          "svg",
          {
            width: "20",
            height: "20",
            viewBox: "0 0 22 22",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
          },
          React.createElement("rect", {
            x: "0.5",
            y: "0.5",
            width: "20",
            height: "20",
            rx: "10.5",
            fill: theme.palette.grey[200],
          }),
          React.createElement("rect", {
            x: "0.5",
            y: "0.5",
            width: "20",
            height: "20",
            rx: "10.5",
            stroke: theme.palette.grey[300],
          }),
        ),
        checkedIcon: React.createElement(
          "svg",
          {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
          },
          React.createElement("path", {
            d: "M10 0C4.49 0 0 4.49 0 10C0 15.51 4.49 20 10 20C15.51 20 20 15.51 20 10C20 4.49 15.51 0 10 0ZM14.78 7.7L9.11 13.37C8.97 13.51 8.78 13.59 8.58 13.59C8.38 13.59 8.19 13.51 8.05 13.37L5.22 10.54C4.93 10.25 4.93 9.77 5.22 9.48C5.51 9.19 5.99 9.19 6.28 9.48L8.58 11.78L13.72 6.64C14.01 6.35 14.49 6.35 14.78 6.64C15.07 6.93 15.07 7.4 14.78 7.7Z",
            fill: "currentColor",
          }),
        ),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          color: palette.neutral[700],
          "&:hover": {
            backgroundColor: palette.action!.hover,
            [`& .${outlinedInputClasses.notchedOutline}`]: {
              borderColor: palette.neutral[200],
            },
          },
          [`&.${outlinedInputClasses.focused}`]: {
            backgroundColor: "transparent",
            [`& .${outlinedInputClasses.notchedOutline}`]: {
              borderColor: (palette.primary as PaletteColor).main,
              borderWidth: "3px",
            },
          },
          [`&.${filledInputClasses.error}`]: {
            [`& .${outlinedInputClasses.notchedOutline}`]: {
              borderColor: (palette.error as PaletteColor).main,
              borderWidth: "3px",
            },
          },
        },
        input: {
          fontSize: 14,
          fontWeight: 500,
          lineHeight: "24px",
        },
        notchedOutline: {
          borderColor: palette.neutral[200],
          transition: theme.transitions.create(["border-color", "box-shadow"]),
        },
      },
    },
    MuiSwitch: {
      defaultProps: {
        color: "primary",
      },
      styleOverrides: {
        root: {
          width: 46,
          height: 26,
          padding: 0,
          "& .MuiSwitch-track": {
            borderRadius: 26 / 2,
            transition: theme.transitions.create(["background-color"], {
              duration: 500,
            }),
            backgroundColor: theme.palette.grey[300],
          },
        },
        switchBase: {
          color: palette.neutral[500],
          padding: 1,
          margin: 1,
          transitionDuration: "300ms",
          "&.Mui-checked + .MuiSwitch-track": {
            opacity: 1,
            backgroundColor: (palette.primary as PaletteColor).main,
          },
        },
        track: {
          backgroundColor: palette.neutral[400],
          opacity: 1,
        },
        thumb: {
          boxSizing: "border-box",
          width: 22,
          height: 22,
          color: theme.palette.common.white,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontSize: 14,
          fontWeight: 500,
          lineHeight: 1.71,
          minWidth: "auto",
          paddingLeft: 0,
          paddingRight: 0,
          textTransform: "none",
          "& + &": {
            marginLeft: 24,
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottomColor: palette.divider,
          padding: "15px 16px",
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          borderBottom: "none",
          [`& .${tableCellClasses.root}`]: {
            backgroundColor: palette.neutral[50],
            color: palette.neutral[700],
            borderBottom: "none",
            fontSize: 12,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: 0.5,
            textTransform: "uppercase",
          },
          [`& .${tableCellClasses.paddingCheckbox}`]: {
            paddingTop: 4,
            paddingBottom: 4,
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "filled",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            border: `1px solid ${palette.grayscale[300]}`,
            "&:hover": {
              border: `1px solid ${palette.grayscale[300]}`,
            },
          },
        },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        root: {
          backgroundColor: palette.divider,
        },
      },
    },
  } as Components & { MuiLoadingButton?: any };
};
