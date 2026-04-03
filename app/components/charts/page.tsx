"use client";

import { Box, Paper, Typography } from "@mui/material";
import {
  areaChartOptions,
  areaChartSeries,
  ReactApexChart,
} from "@root/components";

export default function ChartsPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 4,
          bgcolor: "background.paper",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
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
          options={areaChartOptions}
          series={areaChartSeries}
          type="area"
          height={350}
          isThemeColors={false}
        />
      </Paper>
    </Box>
  );
}
