"use client";

import { Box, CircularProgress, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { CustomChart } from "@root/components/charts/Chart";
import {
  buildCasesChartFromMonthlyGraph,
  getCasesChartOptions,
  getEvenYAxisMax,
  casesChartSeries,
} from "./cases-chart-data";
import type { CaseMonthlyGraphItem } from "@root/services/app/cases-api/cases-api";

interface CasesChartProps {
  monthlyGraph?: CaseMonthlyGraphItem[];
  isLoading?: boolean;
}

export default function CasesChart({ monthlyGraph = [], isLoading = false }: CasesChartProps) {
  const { series, categories } =
    monthlyGraph.length > 0
      ? buildCasesChartFromMonthlyGraph(monthlyGraph)
      : { series: casesChartSeries, categories: [] };
  const dataValues = series[0]?.data ?? [];
  const yAxisMax = getEvenYAxisMax(dataValues);
  const chartCategories =
    categories.length > 0
      ? categories
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const options = getCasesChartOptions(chartCategories, yAxisMax);

  if (isLoading) {
    return (
      <Box sx={{ flex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            px: { xs: 2, sm: 3, md: 2 },
            py: { xs: 2, sm: 3, md: 1 },
            borderRadius: "16px",
            bgcolor: "background.paper",
            boxShadow: "0px 4px 20px 0px rgba(0, 0, 0, 0.04)",
            minHeight: 280,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress size={40} />
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ flex: 1 }}>
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.4,
          delay: 0.1,
          ease: "easeOut",
        }}
        whileHover={{
          scale: 1.02,
          y: -4,
          transition: {
            duration: 0.3,
            ease: "easeOut",
          },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            px: { xs: 2, sm: 3, md: 2 },
            py: { xs: 2, sm: 3, md: 1 },
            borderRadius: "16px",
            bgcolor: "background.paper",
            boxShadow: "0px 4px 20px 0px rgba(0, 0, 0, 0.04)",
            transition: "box-shadow 0.3s ease",
          }}
        >
          <Typography
            variant="textLgBold"
            sx={{
              mb: 1,
              color: "grayscale.900",
              fontWeight: 700,
            }}
          >
            Monthly Cases
          </Typography>
          <Box
            sx={{
              overflowX: { xxs: "auto", md: "hidden" },
              overflowY: "hidden",
              "&::-webkit-scrollbar": {
                height: "6px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "transparent",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "grayscale.200",
                borderRadius: "10px",
              },
            }}
          >
            <Box
              sx={{
                minWidth: { xxs: "600px", sm: "600px", md: "auto" },
              }}
            >
              <CustomChart
                options={options}
                series={series}
                type="area"
                height={220}
                isThemeColors={false}
              />
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
