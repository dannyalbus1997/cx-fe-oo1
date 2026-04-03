import { useMemo } from "react";
import type { ApexOptions } from "apexcharts";
import { areaChartOptions } from "./TransactionVolumeData";

type Currency = "GBP" | "EUR" | "USDC";

interface ChartSeries {
  name: string;
  data: number[];
}

const useTransactionVolume = (selectedCurrency: Currency = "GBP") => {
 

  // Extended dummy data with extensive variation and realistic trends
  const extendedCurrencyData = {
    GBP: {
      inbound: [
        185.5, 568.2, 198.8, 595.53, 212.3, 498.7, // Jan-Jun - Higher starting values
        225.2, 348.5, 275.3, 568.1, 252.4, 335.8, // Jul-Dec - Peak in Sep
      ],
      outbound: [
        155.2, 408.5, 175.8, 432.15, 162.3, 328.7, // Jan-Jun
        178.2, 262.5, 178.3, 468.1, 185.4, 242.8, // Jul-Dec
      ],
    },
    EUR: {
      inbound: [
        285.8, 262.3, 310.5, 295.2, 288.7, 275.4, // Jan-Jun - Higher EUR values
        292.3, 325.8, 358.2, 345.6, 328.9, 305.2, // Jul-Dec - Strong growth
      ],
      outbound: [
        188.5, 168.7, 198.2, 185.8, 180.5, 172.1, // Jan-Jun
        186.8, 202.3, 226.7, 218.2, 207.5, 198.9, // Jul-Dec
      ],
    },
    USDC: {
      inbound: [
        420.3, 385.8, 455.2, 438.7, 422.1, 410.5, // Jan-Jun - Highest values
        428.9, 485.6, 528.4, 515.2, 498.7, 475.3, // Jul-Dec - Peak performance
      ],
      outbound: [
        275.2, 255.5, 295.8, 280.3, 276.2, 268.7, // Jan-Jun
        274.5, 312.1, 347.3, 338.5, 327.2, 308.9, // Jul-Dec
      ],
    },
  };

  const { chartSeries, chartOptions } = useMemo(() => {
    // Using extended dummy data for better visualization
    const currentData = extendedCurrencyData[selectedCurrency];
    
    const series: ChartSeries[] = [
      {
        name: "Inbound",
        data: currentData.inbound,
      },
      {
        name: "Outbound",
        data: currentData.outbound,
      },
    ];

    // Currency symbols
    const currencySymbols: Record<Currency, string> = {
      GBP: "£",
      EUR: "€",
      USDC: "$",
    };

    const currencySymbol = currencySymbols[selectedCurrency];

    const options: Partial<ApexOptions> = {
      ...areaChartOptions,
      colors: ["#22C55E", "#EF4444"], // Green for Inbound, Red for Outbound
      stroke: {
        ...areaChartOptions.stroke,
        colors: ["#22C55E", "#EF4444"],
      },
      fill: {
        ...areaChartOptions.fill,
        gradient: {
          ...areaChartOptions.fill?.gradient,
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
      xaxis: {
        ...(areaChartOptions.xaxis || {}),
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      },
      yaxis: {
        min: 0,
        max: 600,
        tickAmount: 8,
        labels: {
          style: {
            colors: "#9CA3AF",
            fontSize: "12px",
          },
          formatter: (value: number) => {
            if (value >= 1000) {
              return `${(value / 1000).toFixed(1)}M`;
            }
            return `${value.toFixed(0)}k`;
          },
        },
      },
      tooltip: {
        shared: true,
        intersect: false,
        theme: "dark",
        custom: ({ series, dataPointIndex }) => {
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const currentYear = new Date().getFullYear();
          const month = months[dataPointIndex];
          
          const inboundValue = series[0][dataPointIndex];
          const outboundValue = series[1][dataPointIndex];
          
          let tooltipContent = `<div style="padding: 8px; background: #1F2937; border-radius: 4px;">`;
          tooltipContent += `<div style="margin-bottom: 4px; font-weight: 600; color: #fff;">${month} ${currentYear}</div>`;
          
          // Inbound
          tooltipContent += `<div style="display: flex; align-items: center; margin-bottom: 4px;">`;
          tooltipContent += `<span style="width: 8px; height: 8px; border-radius: 50%; background: #22C55E; margin-right: 8px;"></span>`;
          tooltipContent += `<span style="color: #fff;">Inbound: ${currencySymbol}${inboundValue.toFixed(2)}k</span>`;
          tooltipContent += `</div>`;
          
          // Outbound
          tooltipContent += `<div style="display: flex; align-items: center;">`;
          tooltipContent += `<span style="width: 8px; height: 8px; border-radius: 50%; background: #EF4444; margin-right: 8px;"></span>`;
          tooltipContent += `<span style="color: #fff;">Outbound: ${currencySymbol}${outboundValue.toFixed(2)}k</span>`;
          tooltipContent += `</div>`;
          
          tooltipContent += `</div>`;
          
          return tooltipContent;
        },
      },
    };

    return {
      chartSeries: series,
      chartOptions: options,
    };
  }, [extendedCurrencyData, selectedCurrency]);

  return {
    chartSeries,
    chartOptions,
    isLoading: false,
  };
};

export default useTransactionVolume;

