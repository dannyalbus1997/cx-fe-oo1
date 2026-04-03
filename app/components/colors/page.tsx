"use client";

import { Box, Stack, Typography, Paper } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function ColorsPage() {
  const theme = useTheme();

  // Color groups with their shades
  const colorGroups = [
    {
      name: "Common",
      colors: [
        { label: "white", path: "common.white" },
        { label: "black", path: "common.black" },
      ],
    },
    {
      name: "Neutral",
      colors: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
        (shade) => ({
          label: `neutral.${shade}`,
          path: `neutral.${shade}`,
        }),
      ),
    },
    {
      name: "Primary",
      colors: [
        { label: "primary.main", path: "primary.main" },
        { label: "primary.light", path: "primary.light" },
        { label: "primary.dark", path: "primary.dark" },
        ...[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
          (shade) => ({
            label: `primary.${shade}`,
            path: `primary.${shade}`,
          }),
        ),
      ],
    },
    {
      name: "Secondary",
      colors: [
        { label: "secondary.main", path: "secondary.main" },
        { label: "secondary.light", path: "secondary.light" },
        { label: "secondary.dark", path: "secondary.dark" },
        ...[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
          (shade) => ({
            label: `secondary.${shade}`,
            path: `secondary.${shade}`,
          }),
        ),
      ],
    },
    {
      name: "Tertiary",
      colors: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
        (shade) => ({
          label: `tertiary.${shade}`,
          path: `tertiary.${shade}`,
        }),
      ),
    },
    {
      name: "Grayscale",
      colors: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
        (shade) => ({
          label: `grayscale.${shade}`,
          path: `grayscale.${shade}`,
        }),
      ),
    },
    {
      name: "Gray",
      colors: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
        (shade) => ({
          label: `gray.${shade}`,
          path: `gray.${shade}`,
        }),
      ),
    },
    {
      name: "Light",
      colors: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
        (shade) => ({
          label: `light.${shade}`,
          path: `light.${shade}`,
        }),
      ),
    },
    {
      name: "Success",
      colors: [
        { label: "success.main", path: "success.main" },
        { label: "success.light", path: "success.light" },
        { label: "success.dark", path: "success.dark" },
        ...[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
          (shade) => ({
            label: `success.${shade}`,
            path: `success.${shade}`,
          }),
        ),
      ],
    },
    {
      name: "Warning",
      colors: [
        { label: "warning.main", path: "warning.main" },
        { label: "warning.light", path: "warning.light" },
        { label: "warning.dark", path: "warning.dark" },
        ...[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
          (shade) => ({
            label: `warning.${shade}`,
            path: `warning.${shade}`,
          }),
        ),
      ],
    },
    {
      name: "Error",
      colors: [
        { label: "error.main", path: "error.main" },
        { label: "error.light", path: "error.light" },
        { label: "error.dark", path: "error.dark" },
        ...[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
          (shade) => ({
            label: `error.${shade}`,
            path: `error.${shade}`,
          }),
        ),
      ],
    },
    {
      name: "Info",
      colors: [
        { label: "info.main", path: "info.main" },
        { label: "info.light", path: "info.light" },
        { label: "info.dark", path: "info.dark" },
        ...[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
          (shade) => ({
            label: `info.${shade}`,
            path: `info.${shade}`,
          }),
        ),
      ],
    },
    {
      name: "Text",
      colors: [
        { label: "text.primary", path: "text.primary" },
        { label: "text.secondary", path: "text.secondary" },
        { label: "text.disabled", path: "text.disabled" },
      ],
    },
  ];

  // Helper function to get color value from theme path
  const getColorValue = (path: string): string => {
    const parts = path.split(".");
    let value: any = theme.palette;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      // Check if part is a number (for ColorRange keys like 50, 100, etc.)
      const numPart = parseInt(part, 10);
      if (!isNaN(numPart)) {
        value = value[numPart];
      } else {
        value = value[part];
      }
      if (value === undefined) return "#000000";
    }
    return typeof value === "string" ? value : "#000000";
  };

  // Helper to determine if text should be light or dark
  const getContrastColor = (hexColor: string): string => {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? "#000000" : "#FFFFFF";
  };

  return (
    <Box sx={{ p: 3, bgcolor: "background.default" }}>
      <Box>
        <Typography variant="textMd" sx={{ color: "text.secondary" }}>
          Colors are listed below.
        </Typography>
      </Box>
      <Stack direction="column" spacing={2}>
        {colorGroups.map((group) => (
          <Box key={group.name}>
            <Typography variant="textSmBold" sx={{ mb: 1 }}>
              {group.name}
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(3, 1fr)",
                  sm: "repeat(4, 1fr)",
                  md: "repeat(6, 1fr)",
                  lg: "repeat(8, 1fr)",
                },
                gap: 1,
              }}
            >
              {group.colors.map((color) => {
                const colorValue = getColorValue(color.path);
                const textColor = getContrastColor(colorValue);
                return (
                  <Paper
                    key={color.label}
                    elevation={0}
                    sx={{
                      p: 0.8,
                      bgcolor: colorValue,
                      minHeight: 50,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      border: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Typography
                      variant="textXs"
                      sx={{
                        color: textColor,
                        wordBreak: "break-word",
                        fontSize: "0.9rem",
                        lineHeight: 1.2,
                      }}
                    >
                      {color.label}
                    </Typography>
                    <Typography
                      sx={{
                        color: textColor,
                        opacity: 0.7,
                        mt: 0.5,
                        fontSize: "0.75rem",
                        lineHeight: 1,
                      }}
                    >
                      {colorValue.toUpperCase()}
                    </Typography>
                  </Paper>
                );
              })}
            </Box>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
