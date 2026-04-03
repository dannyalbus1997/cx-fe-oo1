import type { ApexOptions } from "apexcharts";

/* --------------------------------
   CHART OPTIONS
---------------------------------- */

export const areaChartOptions: Partial<ApexOptions> = {
  chart: {
    type: "area",
    toolbar: { show: false },
    zoom: { enabled: false },
    fontFamily: "inherit",
  },
  colors: ["#864CFF"], // Reddish color for the line to match image
  stroke: {
    show: true,
    curve: "smooth",
    width: 2,
    colors: ["#864CFF"],
  },
  fill: {
    type: "gradient",
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.5,
      opacityTo: 0.1,
      stops: [0, 90, 100],
    },
  },
  dataLabels: { enabled: false },
  markers: {
    size: 0,
    colors: ["#864CFF"], // Purple from secondary.500
    strokeColors: "#fff",
    strokeWidth: 2,
    hover: {
      size: 6,
    },
  },
  legend: {
    position: "top",
    horizontalAlign: "right",
    fontSize: "14px",
    fontWeight: 500,
    labels: {
      colors: "#6B7280",
    },
    markers: {
      size: 6,
      fillColors: ["#864CFF"], // Purple dot for Total Overview
      offsetX: -4,
    },
    itemMargin: {
      horizontal: 10,
      vertical: 5,
    },
  },
  xaxis: {
    axisBorder: { show: false },
    axisTicks: { show: false },
    crosshairs: {
      show: true,
      stroke: {
        color: "#864CFF",
        width: 1,
        dashArray: 3,
      },
    },
    labels: {
      style: {
        colors: "#9CA3AF",
        fontSize: "12px",
      },
    },
  },
  yaxis: {
    labels: {
      style: {
        colors: "#9CA3AF",
        fontSize: "12px",
      },
    },
  },
  grid: {
    borderColor: "#F3F4F6",
    strokeDashArray: 3,
    xaxis: {
      lines: { show: false },
    },
    yaxis: {
      lines: { show: true },
    },
  },
  tooltip: {
    shared: true,
    intersect: false,
    theme: "dark",
    custom: ({ series, dataPointIndex }) => {
      const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      const currentYear = 2026; // Match image
      const month = months[dataPointIndex];
      const value = series[0][dataPointIndex];

      return `
        <div style="background: #151F29; padding: 12px; border-radius: 8px; color: #fff; font-family: inherit;">
          <div style="font-size: 12px; margin-bottom: 8px; opacity: 0.8;">${month} ${currentYear}</div>
          <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600;">
            <div style="width: 8px; height: 8px; border-radius: 50%; background: #864CFF;"></div>
            <span>Total Overview: ${value}</span>
          </div>
        </div>
      `;
    },
  },
};
