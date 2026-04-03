"use client";

import { Box, Paper, Typography } from "@mui/material";
import { ReactApexChart } from "@root/components";
import type { ApexOptions } from "apexcharts";
import { motion } from "framer-motion";
import { useMemo } from "react";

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

export default function TransactionChart({ data }: { data: any }) {
  /*
   ========================================
   MAP API DATA
   ========================================
  */
  const chartData = useMemo(() => {
    if (!data?.data) return [];

    return data.data.map((item: any) => {
      const [year, month] = item.month.split("-");

      return {
        month: MONTH_NAMES[Number(month) - 1],
        year,
        transactions_overview: item.total_transactions ?? 0,
        completed: (item.total_transactions ?? 0) * 0.35,
      };
    });
  }, [data]);

  /*
   ========================================
   CHART CONFIG
   ========================================
  */
  const { chartSeries, chartOptions } = useMemo(() => {
    const categories = chartData.map((item: any) => item.month);

    const transactionsOverviewData = chartData.map(
      (item: any) => item.transactions_overview,
    );

    const completedData = chartData.map((item: any) => item.completed);

    const options: Partial<ApexOptions> = {
      chart: {
        type: "area",
        stacked: false,
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      colors: ["#8B5CF6", "#EF4444"],
      dataLabels: { enabled: false },
      stroke: {
        curve: "monotoneCubic",
        width: 3,
        colors: ["#8B5CF6", "#EF4444"],
      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.4,
          opacityTo: 0.1,
          stops: [0, 90, 100],
        },
      },
      legend: { show: false },
      xaxis: {
        categories,
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          style: {
            colors: "#9CA3AF",
            fontSize: "12px",
          },
          rotate: 0,
          hideOverlappingLabels: true,
        },
      },
      yaxis: {
        min: 0,
        tickAmount: 7,
        labels: {
          style: {
            colors: "#9CA3AF",
            fontSize: "12px",
          },
          formatter: (value: number) => Math.round(value).toString(),
        },
      },
      grid: {
        show: true,
        borderColor: "#E5E7EB",
        xaxis: { lines: { show: false } },
        yaxis: { lines: { show: true } },
      },
      tooltip: {
        shared: true,
        intersect: false,
        custom: function ({ series, dataPointIndex, w }: any) {
          const month = w.globals.labels[dataPointIndex];
          const year = chartData[dataPointIndex]?.year ?? "";

          const values = series.map((s: any, idx: number) => ({
            name: w.globals.seriesNames[idx],
            value: s[dataPointIndex],
            color: w.globals.colors[idx],
          }));

          return `
            <div style="
              background:#1F2937;
              padding:12px 16px;
              border-radius:8px;
              box-shadow:0 4px 6px rgba(0,0,0,0.1);
              font-family:inherit;
            ">
              <div style="
                color:#F3F4F6;
                font-size:14px;
                font-weight:600;
                margin-bottom:8px;
              ">
                ${month} ${year}
              </div>
              ${values
              .map(
                (v: any) => `
                <div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
                  <div style="width:8px;height:8px;border-radius:50%;background:${v.color};"></div>
                  <span style="color:#D1D5DB;font-size:13px;">
                    ${v.name}: ${Math.round(v.value)}
                  </span>
                </div>
              `,
              )
              .join("")}
            </div>
          `;
        },
      },
    };

    return {
      chartSeries: [
        {
          name: "Transactions Overview",
          data: transactionsOverviewData,
        },
        {
          name: "Completed",
          data: completedData,
        },
      ],
      chartOptions: options,
    };
  }, [chartData]);

  return (
    <Box sx={{ flex: 1 }}>
      <Paper
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{
          scale: 1.02,
          y: -4,
          transition: { duration: 0.3 },
        }}
        elevation={0}
        sx={{
          p: { xs: 2, sm: 2.5, md: 3 },
          borderRadius: 2,
          bgcolor: "background.paper",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          height: "100%",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Activity
        </Typography>

        <Box sx={{ height: { xs: 300, sm: 350, md: 350 }, width: "100%" }}>
          <ReactApexChart
            options={chartOptions}
            series={chartSeries}
            type="area"
            height="100%"
            isThemeColors={false}
          />
        </Box>
      </Paper>
    </Box>
  );
}