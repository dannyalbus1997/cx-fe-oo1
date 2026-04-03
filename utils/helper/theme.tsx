import type { Theme } from "@mui/material";

export function getThemeColor(theme: Theme, fill: string): string {
  if (!theme || !fill) return "";
  const [color, shade] = (fill?.split(".") as [string, string]) ?? ["", ""];
  return (
    (theme?.palette?.[color as keyof typeof theme.palette] as any)?.[shade] ??
    ""
  );
}
