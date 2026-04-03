import { ApexOptions } from "apexcharts";

/* --------------------------------
   CHART OPTIONS
---------------------------------- */

export const areaChartOptions: Partial<ApexOptions> = {
  chart: {
    type: "area",
    toolbar: { show: false },
    zoom: { enabled: false },
  },

  // Green for GBP, Red for EUR
  colors: ["#22C55E", "#EF4444"],

  stroke: {
    show: true,
    curve: "monotoneCubic",
    width: 2,
    colors: ["#22C55E", "#EF4444"],
  },
  
  fill: {
    type: "gradient",
    gradient: {
      opacityFrom: 0.3,
      opacityTo: 0.1,
      stops: [0, 90, 100],
      colorStops: [
        [
          {
            offset: 0,
            color: "#22C55E",
            opacity: 0.3,
          },
          {
            offset: 100,
            color: "#22C55E",
            opacity: 0.1,
          },
        ],
        [
          {
            offset: 0,
            color: "#EF4444",
            opacity: 0.3,
          },
          {
            offset: 100,
            color: "#EF4444",
            opacity: 0.1,
          },
        ],
      ],
    },
  },

  dataLabels: { enabled: false },

  legend: {
    position: "top",
    horizontalAlign: "right",
    fontSize: "13px",
    markers: { 
      size: 8,
    },
    itemMargin: {
      horizontal: 10,
      vertical: 5,
    },
  },

  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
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
    max: 14.0,
    tickAmount: 7,
    labels: {
      style: {
        colors: "#9CA3AF",
        fontSize: "12px",
      },
      formatter: (value: number) => {
        return `${value.toFixed(1)}M`;
      },
    },
  },

  grid: {
    borderColor: "#E5E7EB",
    strokeDashArray: 4,
    xaxis: {
      lines: {
        show: true,
      },
    },
    yaxis: { 
      lines: { 
        show: true,
      },
    },
  },

  tooltip: {
    shared: true,
    intersect: false,
    theme: "dark",
    custom: ({ series, seriesIndex, dataPointIndex, w }) => {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const currentYear = new Date().getFullYear();
      const month = months[dataPointIndex];
      
      let tooltipContent = `<div style="padding: 8px; background: #1F2937; border-radius: 4px;">`;
      tooltipContent += `<div style="margin-bottom: 4px; font-weight: 600; color: #fff;">${month} ${currentYear}</div>`;
      
      // GBP
      tooltipContent += `<div style="display: flex; align-items: center; margin-bottom: 4px;">`;
      tooltipContent += `<span style="width: 8px; height: 8px; border-radius: 50%; background: #22C55E; margin-right: 8px;"></span>`;
      tooltipContent += `<span style="color: #fff;">GBP : £${series[0][dataPointIndex].toFixed(2)}M</span>`;
      tooltipContent += `</div>`;
      
      // EUR
      tooltipContent += `<div style="display: flex; align-items: center;">`;
      tooltipContent += `<span style="width: 8px; height: 8px; border-radius: 50%; background: #EF4444; margin-right: 8px;"></span>`;
      tooltipContent += `<span style="color: #fff;">EUR : €${series[1][dataPointIndex].toFixed(2)}M</span>`;
      tooltipContent += `</div>`;
      
      tooltipContent += `</div>`;
      
      return tooltipContent;
    },
  },
};
