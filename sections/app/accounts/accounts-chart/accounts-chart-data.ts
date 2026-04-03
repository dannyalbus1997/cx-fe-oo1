import type { ApexOptions } from "apexcharts";

/* --------------------------------
   CONSTANTS
---------------------------------- */

const MONTH_POINTS = 6;

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const X_AXIS_CATEGORIES = MONTHS.flatMap((month) => [
  month,
  ...Array(MONTH_POINTS - 1).fill(""),
]);

/* --------------------------------
   SERIES DATA
---------------------------------- */

export const areaChartSeries = [
  {
    name: "Total Accounts",
    data: [
      580, 620, 550, 680, 620, 720,
      650, 780, 700, 850, 780, 920,
      820, 750, 880, 800, 920, 850,
      980, 900, 820, 920, 850, 780,
      720, 800, 750, 880, 820, 950,
      880, 1020, 920, 850, 780, 720,
      680, 750, 700, 820, 780, 880,
      820, 920, 850, 780, 720, 680,
      720, 800, 750, 850, 780, 920,
      850, 950, 880, 820, 750, 680,
      620, 700, 650, 780, 720, 850,
      780, 520, 580, 520, 480, 550,
    ],
  },
  {
    name: "Active",
    data: [
      420, 450, 400, 480, 440, 520,
      470, 550, 500, 580, 540, 620,
      580, 520, 600, 550, 620, 580,
      650, 600, 560, 620, 580, 540,
      500, 550, 520, 600, 560, 640,
      600, 680, 620, 580, 540, 500,
      480, 520, 490, 560, 530, 600,
      560, 620, 580, 540, 500, 480,
      500, 550, 520, 580, 540, 620,
      580, 640, 600, 560, 520, 480,
      450, 500, 470, 540, 500, 580,
      540, 380, 420, 380, 350, 400,
    ],
  },
  {
    name: "Blocked",
    data: [
      260, 290, 250, 320, 280, 360,
      310, 380, 340, 400, 360, 420,
      380, 340, 400, 360, 420, 380,
      450, 400, 370, 420, 380, 350,
      320, 360, 340, 400, 370, 430,
      400, 460, 420, 380, 340, 310,
      290, 340, 310, 370, 340, 400,
      370, 420, 380, 350, 320, 290,
      310, 360, 330, 390, 360, 420,
      380, 440, 400, 370, 330, 300,
      270, 320, 290, 360, 330, 390,
      350, 250, 280, 250, 230, 270,
    ],
  },
];

/* --------------------------------
   CHART OPTIONS
---------------------------------- */

export const areaChartOptions: Partial<ApexOptions> = {
  chart: {
    type: "area",
    toolbar: { show: false },
    zoom: { enabled: false },
  },

  colors: ["#8B5CF6", "#22C55E", "#EF4444"],

  stroke: {
    show: true,
    curve: "monotoneCubic",
    width: 3, // 👈 border thickness
    colors: ["#8B5CF6", "#22C55E", "#EF4444"], // 👈 line colors
  },
  
  fill: {
    type: "gradient",
    gradient: {
      opacityFrom: 0.4,
      opacityTo: 0.1,
      stops: [0, 90, 100],
    },
  },

  dataLabels: { enabled: false },

  legend: {
    position: "top",
    horizontalAlign: "right",
    fontSize: "13px",
    markers: { size: 8 },
  },

  xaxis: {
    categories: X_AXIS_CATEGORIES,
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
    max: 1400,
    tickAmount: 7,
    labels: {
      style: {
        colors: "#9CA3AF",
        fontSize: "12px",
      },
      formatter: (value) =>
        value >= 1000 ? `${value / 1000}k` : value.toString(),
    },
  },

  grid: {
    borderColor: "#E5E7EB",
    yaxis: { lines: { show: true } },
  },

  tooltip: {
    shared: true,
    intersect: false,
    x: {
      formatter: (_, { dataPointIndex }) => {
        const monthIndex = Math.floor(dataPointIndex / MONTH_POINTS);
        return `${MONTHS[monthIndex]} ${new Date().getFullYear()}`;
      },
    },
  },
};
