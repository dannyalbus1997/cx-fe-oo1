"use client";

import { Box, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { ReactApexChart } from "@root/components";
import { useGetOnboardingGraphDataQuery } from "@root/services/app/onboarding-api";
import { useMemo } from "react";
import type { ApexOptions } from "apexcharts";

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

const formatMonth = (monthString: string): string => {
  // monthString format: "2025-02"
  const [, month] = monthString.split("-");
  const monthIndex = parseInt(month, 10) - 1;
  return MONTH_NAMES[monthIndex] || monthString;
};

export default function OnboardingChart() {
  const { data, isError } = useGetOnboardingGraphDataQuery({
    type: "onboarding",
  });

  const { chartSeries, chartOptions } = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        chartSeries: [
          { name: "Total Leads", data: [] },
          { name: "Approved", data: [] },
          { name: "Rejected", data: [] },
        ],
        chartOptions: {
          xaxis: { categories: [] },
        },
      };
    }

    const categories = data.map((item) => formatMonth(item.month));
    const totalLeadsData = data.map((item) => item.total_leads ?? 0);
    const approvedData = data.map((item) => item.approved ?? 0);
    const rejectedData = data.map((item) => item.rejected ?? 0);

    const maxValue = Math.max(
      ...totalLeadsData,
      ...approvedData,
      ...rejectedData,
      100
    );

    const options: Partial<ApexOptions> = {
      chart: {
        type: "area",
        stacked: false,
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      colors: ["#8B5CF6", "#22C55E", "#EF4444"],
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "monotoneCubic",
        width: 3,
        colors: ["#8B5CF6", "#22C55E", "#EF4444"],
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
      legend: {
        show: true,
        position: "top",
        horizontalAlign: "right",
        floating: false,
        fontSize: "13px",
        
        fontWeight: 500,
        markers: {
          size: 8,
          shape: "circle",
        },
        itemMargin: {
          horizontal: 12,
          vertical: 0,
        },
      },
      xaxis: {
        categories,
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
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
        max: maxValue > 0 ? Math.ceil(maxValue * 1.2) : 100,
        tickAmount: 7,
        labels: {
          style: {
            colors: "#9CA3AF",
            fontSize: "12px",
            
          },
          formatter: (value: number) => {
            if (value >= 1000) {
              return (
                (value / 1000).toFixed(1).replace(".0", "") +
                "," +
                "000".slice(0, 3 - Math.floor(value / 1000).toString().length + 1)
              );
            }
            return value.toString();
          },
        },
      },
      grid: {
        show: true,
        borderColor: "#E5E7EB",
        strokeDashArray: 0,
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: true,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
        },
      },
      tooltip: {
        shared: true,
        intersect: false,
      },
    };

    return {
      chartSeries: [
        {
          name: "Total Leads",
          data: totalLeadsData,
        },
        {
          name: "Approved",
          data: approvedData,
        },
        {
          name: "Rejected",
          data: rejectedData,
        },
      ],
      chartOptions: options,
    };
  }, [data]);

  if (isError) {
    return (
      <Box sx={{ flex: 1 }}>
        <Paper
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 2,
            bgcolor: "background.paper",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: 400,
          }}
        >
          <Typography variant="body2" color="error">
            Failed to load graph data
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ flex: 1 }}>
      <Paper
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.5, 
          delay: 0.2, 
          ease: "easeOut" 
        }}
        whileHover={{
          scale: 1.02,
          y: -4,
          transition: {
            duration: 0.3,
            ease: "easeOut",
          },
        }}
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 2,
          bgcolor: "background.paper",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
          cursor: "pointer",
          transition: "box-shadow 0.3s ease",
          "&:hover": {
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
          },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 2,
            color: "text.primary",
          }}
        >
          Activity
        </Typography>
        <ReactApexChart
          options={chartOptions}
          series={chartSeries}
          type="area"
          height={350}
          isThemeColors={false}
        />
      </Paper>
    </Box>
  );
}
