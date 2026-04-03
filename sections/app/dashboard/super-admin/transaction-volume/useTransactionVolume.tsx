import { useMemo } from "react";
import { ApexOptions } from "apexcharts";
import { areaChartOptions } from "./TransactionVolumeData";

interface ChartSeries {
  name: string;
  data: number[];
}

const useTransactionVolume = () => {
  // Data matching the image: B2B Transaction Volume chart
  // GBP: starts ~5.5M in Jan, dips in Feb, rises over 6.0M in Mar, 6.52M in Apr, peaks ~8.0M in Sep, ends ~5.0M in Dec
  // EUR: starts ~3.5M in Jan, dips slightly, rises over 4.0M in Mar, 3.04M in Apr, peaks ~4.5M in Sep, ends ~3.5M in Dec
  const gbpData = [
    5.5, 5.2, 6.2, 6.52, 5.8, 5.5, // Jan-Jun (Apr has exact value 6.52M from tooltip)
    6.0, 7.2, 8.0, 6.5, 5.3, 5.0, // Jul-Dec (Sep peaks around 8.0M)
  ];
  // const gbpData = [
  //   5.5, 5.2, 6.2, 6.52, 5.8, 5.5, // Jan-Jun (Apr has exact value 6.52M from tooltip)
  //   6.0, 7.2, 8.0, 6.5, 5.3, 5.0, // Jul-Dec (Sep peaks around 8.0M)
  // ];

  const eurData = [
    3.5, 3.3, 4.1, 3.04, 3.6, 3.5, // Jan-Jun (Apr has exact value 3.04M from tooltip)
    3.8, 4.2, 4.5, 4.0, 3.6, 3.5, // Jul-Dec (Sep peaks around 4.5M)
  ];

  const { chartSeries, chartOptions } = useMemo(() => {
    const series: ChartSeries[] = [
      {
        name: "GBP",
        data: gbpData,
      },
      {
        name: "EUR",
        data: eurData,
      },
    ];

    const options: Partial<ApexOptions> = {
      ...areaChartOptions,
      xaxis: {
        ...(areaChartOptions.xaxis || {}),
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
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
      tooltip: {
        ...areaChartOptions.tooltip,
        x: {
          formatter: (_, { dataPointIndex }) => {
            const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            const currentYear = new Date().getFullYear();
            return `${months[dataPointIndex]} ${currentYear}`;
          },
        },
        y: {
          formatter: (value: number, { seriesIndex }) => {
            const currency = seriesIndex === 0 ? "£" : "€";
            return `${currency}${value.toFixed(2)}M`;
          },
        },
      },
    };

    return {
      chartSeries: series,
      chartOptions: options,
    };
  }, []);

  return {
    chartSeries,
    chartOptions,
    isLoading: false,
  };
};

export default useTransactionVolume;

