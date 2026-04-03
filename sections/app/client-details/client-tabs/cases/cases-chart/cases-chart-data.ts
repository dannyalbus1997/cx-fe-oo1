import type { ApexOptions } from "apexcharts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const casesChartSeries = [
  {
    name: "Cases",
    data: [12, 19, 15, 22, 18, 25, 21, 28, 24, 30, 26, 32],
  },
];

export const casesChartOptions: Partial<ApexOptions> = {
  chart: {
    type: "area",
    toolbar: { show: false },
    zoom: { enabled: false },
  },

  colors: ["#3730A3"],

  stroke: {
    show: true,
    curve: "smooth",
    width: 2,
    colors: ["#3730A3"],
  },

  fill: {
    type: "gradient",
    gradient: {
      opacityFrom: 0.3,
      opacityTo: 0.05,
      stops: [0, 100],
    },
  },

  dataLabels: { enabled: false },

  legend: { show: false },

  xaxis: {
    categories: MONTHS,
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
    tickAmount: 5,
    labels: {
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
