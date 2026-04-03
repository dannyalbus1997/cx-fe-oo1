"use client";

import { Box, Typography, Paper } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function TypographyPage() {
  const theme = useTheme();

  // Typography variants
  const typographyVariants = [
    { name: "2xl", variant: "2xl" },
    { name: "XL", variant: "XL" },
    { name: "lg", variant: "lg" },
    { name: "md", variant: "md" },
    { name: "sm", variant: "sm" },
    { name: "xs", variant: "xs" },
    { name: "xl", variant: "xl" },
    { name: "textLg", variant: "textLg" },
    { name: "textMd", variant: "textMd" },
    { name: "textSm", variant: "textSm" },
    { name: "textXs", variant: "textXs" },
    { name: "2xlMedium", variant: "2xlMedium" },
    { name: "XLMedium", variant: "XLMedium" },
    { name: "lgMedium", variant: "lgMedium" },
    { name: "mdMedium", variant: "mdMedium" },
    { name: "smMedium", variant: "smMedium" },
    { name: "xsMedium", variant: "xsMedium" },
    { name: "xlMedium", variant: "xlMedium" },
    { name: "textLgMedium", variant: "textLgMedium" },
    { name: "textMdMedium", variant: "textMdMedium" },
    { name: "textSmMedium", variant: "textSmMedium" },
    { name: "textXsMedium", variant: "textXsMedium" },
    { name: "2xlBold", variant: "2xlBold" },
    { name: "XLBold", variant: "XLBold" },
    { name: "lgBold", variant: "lgBold" },
    { name: "mdBold", variant: "mdBold" },
    { name: "smBold", variant: "smBold" },
    { name: "xsBold", variant: "xsBold" },
    { name: "xlBold", variant: "xlBold" },
    { name: "textLgBold", variant: "textLgBold" },
    { name: "textMdBold", variant: "textMdBold" },
    { name: "textSmBold", variant: "textSmBold" },
    { name: "textXsBold", variant: "textXsBold" },
  ];

  const formatValue = (value: unknown): string | undefined => {
    if (value === undefined || value === null) return undefined;
    if (Array.isArray(value)) return value.join(", ");
    if (typeof value === "object") {
      return Object.entries(value as Record<string, unknown>)
        .map(([k, v]) => `${k}: ${v}`)
        .join("; ");
    }
    return String(value);
  };

  return (
    <Box sx={{ p: 3, bgcolor: "background.default" }}>
      <Box>
        <Typography variant="textMd" sx={{ color: "text.secondary" }}>
          All typography variants are listed below.
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        {typographyVariants.map((typography, index) => {
          const variantKey =
            typography.variant as keyof typeof theme.typography;
          const typographyStyle = theme.typography[variantKey] ?? {};
          const detailItems = [
            {
              label: "fontSize",
              value: formatValue((typographyStyle as any).fontSize),
            },
            {
              label: "fontWeight",
              value: formatValue((typographyStyle as any).fontWeight),
            },
            {
              label: "lineHeight",
              value: formatValue((typographyStyle as any).lineHeight),
            },
            {
              label: "fontFamily",
              value: formatValue((typographyStyle as any).fontFamily),
            },
            {
              label: "letterSpacing",
              value: formatValue((typographyStyle as any).letterSpacing),
            },
          ].filter((item) => item.value);

          return (
            <Paper
              key={typography.name}
              elevation={0}
              sx={{
                p: 1.5,
                mb: index < typographyVariants.length - 1 ? 2.5 : 0,
                border: "1px solid",
                borderColor: "#d1d5db",
                boxShadow: `inset 0 -1px 0 #d1d5db`,
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 0.5,
                }}
              >
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5,
                    px: 1.2,
                    py: 0.45,
                    borderRadius: 999,
                    border: "none",
                    bgcolor: theme.palette.success[500],
                    width: "fit-content",
                  }}
                >
                  <Typography variant="textXs">
                    variant="{typography.variant}"
                  </Typography>
                </Box>
                {detailItems.length > 0 &&
                  detailItems.map((item) => (
                    <Box
                      key={item.label}
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.5,
                        px: 1,
                        py: 0.3,
                        borderRadius: 999,
                        border: "1px solid",
                        borderColor: theme.palette.grey[100],
                        bgcolor: theme.palette.grey[50],
                      }}
                    >
                      <Typography variant="textXs" sx={{ fontSize: "0.8rem" }}>
                        {item.label}: {item.value}
                      </Typography>
                    </Box>
                  ))}
              </Box>
              <Typography variant={typography.variant as any}>
                The quick brown fox jumps over the lazy dog
              </Typography>
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
}
