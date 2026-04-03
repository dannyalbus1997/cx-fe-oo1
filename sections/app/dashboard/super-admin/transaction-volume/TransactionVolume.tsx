"use client";
import { Box, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { CustomChart } from "@root/components/charts/Chart";
import useTransactionVolume from "./useTransactionVolume";

export default function TransactionVolume() {
  const { chartSeries, chartOptions } = useTransactionVolume();
  return (
    <Box sx={{ flex: 1 }}>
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
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 1, sm: 2, md: 3 },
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
          variant="textLgBold"
          sx={{
            mb: 2,
            color: "grayscale.800",
          }}
        >
          B2B Transaction Volume
        </Typography>
        <Box
          sx={{
            overflowX: { xxs: "auto", md: "hidden" },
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
        </Paper>
      </Box>
    </Box>
  );
}