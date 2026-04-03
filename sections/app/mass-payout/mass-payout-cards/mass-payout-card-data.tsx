import React from "react";
import type { Theme } from "@mui/material";
import Image from "next/image";
import { pxToRem } from "@shared/utils";
import type { MassPayoutCardProps } from "./mass-payout-cards.interface";
import { completedIcon, failedIcon, pendingIcon, scheduledIcon, totalPayoutsIcon, totalVolumeIcon } from "@root/images";


const IconWrapper: React.FC<{ src: any; alt: string }> = ({ src, alt }) => (
  <Image
    src={src}
    alt={alt}
    width={44}
    height={44}
    style={{
      width: pxToRem(44),
      height: pxToRem(44),
      objectFit: "contain",
      flexShrink: 0,
    }}
  />
);

function formatVolume(value: number): string {
  if (value >= 1_000_000) return `£${(value / 1_000_000).toFixed(1)}m`;
  if (value >= 1_000) return `£${(value / 1_000).toFixed(1)}k`;
  return `£${value.toLocaleString("en-GB", { minimumFractionDigits: 2 })}`;
}

function formatTrend(trend: number): string {
  if (trend === 0) return "";
  const sign = trend > 0 ? "↑" : "↓";
  const pct = Math.abs(trend);
  return `${sign} ${pct}% from last month`;
}

export const getMassPayoutCardsData = (
  theme: Theme,
  widgets?: Record<string, unknown> | null
): MassPayoutCardProps[] => {
  const w = widgets as Record<string, number> | null | undefined;
  const n = (v: unknown) => (typeof v === "number" && !Number.isNaN(v) ? v : 0);
  return [
    {
      title: "Total Payouts",
      subtitle: undefined,
      value: w != null && w.totalPayouts != null ? w.totalPayouts : "—",
      valueColor: theme.palette.grayscale[800],
      trendText: w != null ? formatTrend(n(w.totalPayoutsTrend)) : "↑ 12% from last month",
      trendColor: n(w?.totalPayoutsTrend) >= 0 ? theme.palette.success[600] : theme.palette.error[600],
      iconBackgroundColor: theme.palette.grayscale[100],
      icon: <IconWrapper src={totalPayoutsIcon} alt="Total Payouts" />,
    },
    {
      title: "Total Volume",
      subtitle: "Total amount",
      value: w != null && w.totalVolume != null ? formatVolume(n(w.totalVolume)) : "—",
      valueColor: theme.palette.primary[800],
      trendText: undefined,
      iconBackgroundColor: theme.palette.primary[50],
      icon: <IconWrapper src={totalVolumeIcon} alt="Total Volume" />,
    },
    {
      title: "Pending",
      subtitle: "Awaiting processing",
      value: w != null && w.pending != null ? w.pending : "—",
      valueColor: theme.palette.warning[500],
      trendText: undefined,
      iconBackgroundColor: theme.palette.warning[50],
      icon: <IconWrapper src={pendingIcon} alt="Pending" />,
    },
    {
      title: "Completed",
      subtitle: "Successfully processed",
      value: w != null && w.completed != null ? w.completed : "—",
      valueColor: theme.palette.success[500],
      trendText: undefined,
      iconBackgroundColor: theme.palette.success[50],
      icon: <IconWrapper src={completedIcon} alt="Completed" />,
    },
    {
      title: "Failed",
      subtitle: "Unsuccessful payouts",
      value: w != null && w.failed != null ? w.failed : "—",
      valueColor: theme.palette.error[500],
      trendText: undefined,
      iconBackgroundColor: theme.palette.error[50],
      icon: <IconWrapper src={failedIcon} alt="Failed" />,
    },
    {
      title: "Scheduled",
      subtitle: "Planned payouts",
      value: w != null && w.scheduled != null ? w.scheduled : "—",
      valueColor: theme.palette.info[500],
      trendText: undefined,
      iconBackgroundColor: theme.palette.info[50],
      icon: <IconWrapper src={scheduledIcon} alt="Scheduled" />,
    },
  ];
};

