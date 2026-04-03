import { useMemo } from "react";
import type { ApexOptions } from "apexcharts";
import { useGetAccountActivityGraphQuery } from "@root/services/app/account-and-wallet-requests-api/account-and-wallet-requests-api";
import { areaChartOptions } from "./accounts-and-wallet-graph-data";

const MONTH_SHORT: Record<string, string> = {
  "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr", "05": "May", "06": "Jun",
  "07": "Jul", "08": "Aug", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec",
};

/** Format "2026-02" -> "Feb" or "Feb 2026" */
function formatMonthLabel(monthStr: string, withYear = false): string {
  if (!monthStr) return "";
  const [y, m] = monthStr.split("-");
  const short = MONTH_SHORT[m ?? ""] ?? m ?? "";
  return withYear && y ? `${short} ${y}` : short;
}

interface ChartSeries {
  name: string;
  data: number[];
}

const useAccountsAndWalletGraph = () => {
  const { data: graphResponse, isLoading, isError } = useGetAccountActivityGraphQuery();

  const { chartSeries, chartOptions } = useMemo(() => {
    const items = graphResponse?.data ?? [];
    const hasData = Array.isArray(items) && items.length > 0;
    const slice = hasData ? items.slice(-12) : [];

    const totalData = hasData ? slice.map((item) => item.total) : [];
    const pendingData = hasData ? slice.map((item) => item.pending) : [];
    const rejectedData = hasData ? slice.map((item) => item.rejected) : [];
    const approvedData = hasData ? slice.map((item) => item.approved) : [];

    const categories = hasData ? slice.map((item) => formatMonthLabel(item.month)) : [];
    const seriesNames = ["Total", "Pending", "Rejected", "Approved"];
    const seriesColors = ["#864CFF", "#F59E0B", "#EF4444", "#22C55E"];

    const series: ChartSeries[] = [
      { name: "Total", data: totalData },
      { name: "Pending", data: pendingData },
      { name: "Rejected", data: rejectedData },
      { name: "Approved", data: approvedData },
    ];

    const maxVal = Math.max(
      ...totalData,
      ...pendingData,
      ...rejectedData,
      ...approvedData,
      1
    );
    const yMax = Math.ceil(maxVal * 1.2) || 8;

    const options: Partial<ApexOptions> = {
      ...areaChartOptions,
      colors: seriesColors,
      stroke: {
        ...areaChartOptions.stroke,
        colors: seriesColors,
      },
      legend: {
        ...areaChartOptions.legend,
        markers: {
          ...(areaChartOptions.legend as any)?.markers,
          fillColors: seriesColors,
        },
      },
      xaxis: {
        ...(areaChartOptions.xaxis || {}),
        categories: categories.length > 0 ? categories : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        labels: {
          ...(areaChartOptions.xaxis as any)?.labels,
          show: true,
          style: {
            colors: "#9CA3AF",
            fontSize: "12px",
          },
          rotate: 0,
          hideOverlappingLabels: false,
        },
      },
      yaxis: {
        ...(areaChartOptions.yaxis || {}),
        min: 0,
        max: yMax,
        tickAmount: 4,
        labels: {
          style: {
            colors: "#9CA3AF",
            fontSize: "12px",
          },
          formatter: (value: number) => String(value),
        },
      },
      tooltip: {
        ...areaChartOptions.tooltip,
        custom: ({ series: s, dataPointIndex }: { series: number[][]; dataPointIndex: number }) => {
          const monthLabel = categories[dataPointIndex]
            ? formatMonthLabel(slice[dataPointIndex]?.month ?? "", true)
            : "";
          const rows = s
            .map((sr, i) => {
              const val = sr[dataPointIndex];
              if (val == null) return "";
              return `<div style="display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; margin-top: 4px;">
                <div style="width: 8px; height: 8px; border-radius: 50%; background: ${seriesColors[i]}"></div>
                <span>${seriesNames[i] ?? ""}: ${val}</span>
              </div>`;
            })
            .filter(Boolean)
            .join("");
          return `
            <div style="background: #151F29; padding: 12px; border-radius: 8px; color: #fff; font-family: inherit;">
              <div style="font-size: 12px; margin-bottom: 8px; opacity: 0.8;">${monthLabel}</div>
              ${rows}
            </div>
          `;
        },
      },
    };

    return {
      chartSeries: series,
      chartOptions: options,
    };
  }, [graphResponse]);

  return {
    chartSeries,
    chartOptions,
    isLoading,
    isError,
  };
};

export default useAccountsAndWalletGraph;

