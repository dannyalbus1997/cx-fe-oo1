import { useMemo } from "react";
import type { ApexOptions } from "apexcharts";
import { useGetAccountsGraphDataQuery } from "@root/services/app/accounts-api/accounts-api";
import { areaChartOptions } from "./accounts-chart-data";

const MONTH_NAMES = [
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

interface ApiDataItem {
  month: string;
  total_accounts: number;
  active: number;
  blocked: number;
}

interface ChartSeries {
  name: string;
  data: number[];
}

const useAccountsChart = () => {
  const { data: accountsGraphData, isLoading } =
    useGetAccountsGraphDataQuery("accounts");

  const { chartSeries, chartOptions } = useMemo(() => {
    if (!accountsGraphData?.data || accountsGraphData.data.length === 0) {
      return {
        chartSeries: [
          { name: "Total Accounts", data: [] },
          { name: "Active", data: [] },
          { name: "Blocked", data: [] },
        ] as ChartSeries[],
        chartOptions: areaChartOptions,
      };
    }

    const apiData: ApiDataItem[] = accountsGraphData.data;

    const monthLabels = apiData.map((item) => {
      const [year, month] = item.month.split("-");
      return `${MONTH_NAMES[parseInt(month) - 1]}`;
    });

    const fullMonthLabels = apiData.map((item) => {
      const [year, month] = item.month.split("-");
      return `${MONTH_NAMES[parseInt(month) - 1]} ${year}`;
    });

    const totalAccountsData = apiData.map((item) => item.total_accounts);
    const activeData = apiData.map((item) => item.active);
    const blockedData = apiData.map((item) => item.blocked);

    const series: ChartSeries[] = [
      {
        name: "Total Accounts",
        data: totalAccountsData,
      },
      {
        name: "Active",
        data: activeData,
      },
      {
        name: "Blocked",
        data: blockedData,
      },
    ];

    const maxValue = Math.max(
      ...totalAccountsData,
      ...activeData,
      ...blockedData,
      100
    );
    const roundedMax = Math.ceil(maxValue * 1.1);

    const options: Partial<ApexOptions> = {
      ...areaChartOptions,
      xaxis: {
        ...(areaChartOptions.xaxis || {}),
        categories: monthLabels,
      },
      yaxis: {
        min: 0,
        max: roundedMax,
        tickAmount: 7,
        labels: {
          style: {
            colors: "#9CA3AF",
            fontSize: "12px",
          },
          formatter: (value: number) => {
            const roundedValue = Math.round(value);
            return roundedValue >= 1000
              ? `${roundedValue / 1000}k`
              : roundedValue.toString();
          },
        },
      },
      tooltip: {
        ...areaChartOptions.tooltip,
        x: {
          formatter: (_, { dataPointIndex }) => {
            if (
              dataPointIndex >= 0 &&
              dataPointIndex < fullMonthLabels.length
            ) {
              return fullMonthLabels[dataPointIndex];
            }
            return "";
          },
        },
      },
    };

    return {
      chartSeries: series,
      chartOptions: options,
    };
  }, [accountsGraphData]);

  return {
    chartSeries,
    chartOptions,
    isLoading,
  };
};

export default useAccountsChart;

