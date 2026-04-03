"use client";
import { Box, Paper, Skeleton, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { CustomChart } from "@root/components/charts/Chart";
import useAccountsChart from "./use-accounts-chart";


export default function AccountsChart() {
  const { chartSeries, chartOptions, isLoading } = useAccountsChart();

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
        {isLoading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: 300,
            }}
          >
            <Skeleton height={"100%"} width="100%" />
          </Box>
        ) : (
          <Box
          sx={{
            overflowX: { xxs: "auto", md: "hidden" },
            overflowY: "hidden",
            "&::-webkit-scrollbar": {
              height: "4px",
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
              minWidth: { xxs: "600px", sm: "600px", md: "auto" },
            }}
          >
         <CustomChart
            options={chartOptions}
            series={chartSeries}
            type="area"
            height={300}
            isThemeColors={false}
          />
          </Box>
        </Box>
 
        )}
      </Paper>
    </Box>
  );
}
