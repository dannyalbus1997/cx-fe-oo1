import type { ApexOptions } from "apexcharts";

const MONTH_LABELS: Record<string, string> = {
  "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr", "05": "May", "06": "Jun",
  "07": "Jul", "08": "Aug", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec",
};

export interface MonthlyGraphItem {
  month: string;
  count: number;
}

/** Build chart series and categories from API monthlyGraph (e.g. month: "2025-03", count: 0) */
export function buildCasesChartFromMonthlyGraph(monthlyGraph: MonthlyGraphItem[]) {
  const categories = monthlyGraph.map(({ month }) => {
    const [, monthNum] = month.split("-");
    return MONTH_LABELS[monthNum!] ?? monthNum ?? month;
  });
  const data = monthlyGraph.map(({ count }) => count);
  return {
    series: [{ name: "Total Overview", data }],
    categories,
  };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const casesChartSeries = [
  { name: "Total Overview", data: [12, 19, 15, 22, 18, 25, 21, 28, 24, 30, 26, 32] },
];

/** Get Y-axis max as next even number (for labels 0, 2, 4, 6, 8, ...) */
export function getEvenYAxisMax(dataValues: number[]): number {
  const dataMax = dataValues.length ? Math.max(...dataValues) : 0;
  const minMax = 8;
  const max = Math.max(minMax, dataMax);
  return Math.ceil(max / 2) * 2;
}

export function getCasesChartOptions(
  categories: string[],
  yAxisMax: number = 8
): Partial<ApexOptions> {
  const tickAmount = yAxisMax / 2;
  return {
    chart: {
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
    },

    colors: ["#7F63F1"],

    stroke: {
      show: true,
      curve: "smooth",
      width: 2,
      colors: ["#DC2626"],
    },

    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.35,
        opacityTo: 0.08,
        stops: [0, 100],
      },
    },

    dataLabels: { enabled: false },

    legend: {
      show: true,
      position: "top",
      horizontalAlign: "right",
    },

    xaxis: {
      categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: "#9CA3AF",
          fontSize: "12px",
        },
      },
    },

    yaxis: {
      min: 0,
      max: yAxisMax,
      tickAmount,
      labels: {
        formatter: (val: number) => String(Math.round(val)),
        style: {
          colors: "#9CA3AF",
          fontSize: "12px",
        },
      },
    },

    grid: {
      borderColor: "#E5E7EB",
      strokeDashArray: 4,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },

    tooltip: {
      shared: true,
      intersect: false,
    },
  };
}

export const casesChartOptions: Partial<ApexOptions> = getCasesChartOptions(MONTHS);
