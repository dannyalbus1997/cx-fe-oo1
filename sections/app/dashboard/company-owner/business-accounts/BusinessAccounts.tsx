"use client";
import React from "react";
import dynamic from "next/dynamic";
import { Box, Typography, Stack, useTheme } from "@mui/material";
import { motion } from "framer-motion";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const BusinessAccountsChart = () => {
  const theme = useTheme();
  
  const chartData = [
    { label: "Suspended", value: "200", percentage: "10%", color: "error.500" },
    { label: "Under Review", value: "200", percentage: "10%", color: "info.main" },
    { label: "Pending", value: "400", percentage: "20%", color: "warning.400" },
    { label: "Active", value: "1,245", percentage: "60%", color: "#864CFF" },
  ];

  const series = chartData.map((item) => parseInt(item.value.replace(",", "")));
  
  // Theme colors ko actual hex colors me convert karo
  const getThemeColor = (colorPath: string) => {
    const parts = colorPath.split(".");
    let color: any = theme.palette;
    for (const part of parts) {
      color = color?.[part];
    }
    return color || colorPath;
  };
  
  const sliceColors = chartData.map((item) => getThemeColor(item.color));

  const chartOptions: any = {
    chart: {
      type: "donut",
    },
    colors: sliceColors,
    stroke: {
      show: true,
      width: 20,
     height: 20,

     

    },
    plotOptions: {
      pie: {
        borderRadius: 4,
        donut: {
          size: "55%",
        },
        expandOnClick: false,
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    tooltip: {
      enabled: true,
    },
    states: {
      hover: {
        filter: {
          type: "none",
        },
      },
    },
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: 0.1, 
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
      sx={{
        p: 2,
        bgcolor: "common.white",
        borderRadius: "16px",
        minHeight: "400px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
        cursor: "pointer",
        transition: "box-shadow 0.3s ease",
        "&:hover": {
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
        },
      }}>
      <Typography
        variant="textLgBold"
        sx={{
          color: "grayscale.800",
          mb: "16px",
        }}
      >
        Business Accounts
      </Typography>

      <Box
        sx={{
          overflowX: { xxs: "auto",  md: "hidden" },
          overflowY: "hidden",
          "&::-webkit-scrollbar": {
            height: "8px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "grayscale.300",
            borderRadius: "4px",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            justifyContent: { xxs: "flex-start", xs: "center", lg: "flex-start" },
            minWidth: { xs: "600px", sm: "600px", md: "auto" },
          }}
        >
          <Box
            sx={{
              width: { xs: "300px", sm: "350px", md: "400px" },
              flexShrink: 0,
              pointerEvents: "none", // Chart par koi click nahi hoga
            }}
          >
            <Chart
              options={chartOptions}
              series={series}
              type="donut"
              width="100%"
            />
          </Box>

          <Box
            sx={{
              flexShrink: 0,
              width: { xs: "240px", sm: "auto" },
            }}
          >
            <Stack spacing={ { xxs: 2, md: 4 }} sx={{ minWidth: 240 }}>
              {chartData.map((item, index) => (
                <Box
                  key={index}
                  sx={{ display: "flex", flexDirection: "column" }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: getThemeColor(item.color),
                      }}
                    />
                    <Typography
                      variant="textSmMedium"
                      sx={{
                        color: "grayscale.800",
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>

                  <Typography
                    variant="textMdMedium"
                    sx={{
                      ml: 3.5,
                    }}
                  >
                    {item.value}
                    <Typography
                      sx={{ color: "grayscale.500" }}
                      variant="textSmMedium"
                      component="span"
                    >
                      ({item.percentage})
                    </Typography>
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default BusinessAccountsChart;
