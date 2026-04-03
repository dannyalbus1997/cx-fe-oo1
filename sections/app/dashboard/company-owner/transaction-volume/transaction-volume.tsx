"use client";
import { useState } from "react";
import { Box, Paper, Typography, Button, Stack } from "@mui/material";
import { motion } from "framer-motion";
import { CustomChart } from "@root/components/charts/Chart";
import useTransactionVolume from "./use-transaction-volume";

type Currency = "GBP" | "EUR" | "USDC";

export default function TransactionVolume() {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>("GBP");
  const { chartSeries, chartOptions } = useTransactionVolume(selectedCurrency);
  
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
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography
            variant="textLgBold"
            sx={{
              color: "grayscale.800",
            }}
          >
            B2B Transaction Volume
          </Typography>
          
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              backgroundColor: "grayscale.300",
              borderRadius: "8px",
              p: "6px",
            }}
          >
            {(["GBP", "EUR", "USDC"] as Currency[]).map((currency) => {
              const isSelected = currency === selectedCurrency;
              return (
                <Button
                  key={currency}
                  onClick={() => setSelectedCurrency(currency)}
                  sx={{
                    minWidth: "auto",
                    px: "8px",
                    py: "4px",
                    borderRadius: "8px",
                    bgcolor: isSelected ? "grayscale.900" : "transparent",
                    color: isSelected ? "common.white" : "grayscale.700",
                    textTransform: "none",
                    fontSize: "14px",
                    fontWeight: isSelected ? 600 : 400,
                    border: "none",
                    "&:hover": {
                      bgcolor: isSelected ? "grayscale.900" : "grayscale.100",
                      color: isSelected ? "common.white" : "grayscale.900",
                    },
                    transition: "all 0.2s ease",
                  }}
                >
                  {currency}
                </Button>
              );
            })}
          </Stack>
        </Box>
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