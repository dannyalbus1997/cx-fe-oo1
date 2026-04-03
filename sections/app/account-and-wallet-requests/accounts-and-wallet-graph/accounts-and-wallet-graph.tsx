"use client";
import { Box, Paper, Skeleton, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { CustomChart } from "@root/components/charts/Chart";
import useAccountsAndWalletGraph from "./use-accounts-and-wallet-graph";

export default function AccountsAndWalletGraph() {
  const { chartSeries, chartOptions, isLoading } = useAccountsAndWalletGraph();

  // if (isError) {
  //   return (
  //     <Box sx={{ flex: 1 }}>
  //       <Paper
  //         elevation={0}
  //         sx={{
  //           px: { xs: 2, sm: 3, md: 2 },
  //           py: { xs: 2, sm: 3, md: 1 },
  //           borderRadius: "16px",
  //           bgcolor: "background.paper",
  //           boxShadow: "0px 4px 20px 0px rgba(0, 0, 0, 0.04)",
  //         }}
  //       >
  //         <Typography variant="textLgBold" sx={{ mb: 1, color: "grayscale.900", fontWeight: 700 }}>
  //           Activity
  //         </Typography>
  //         <Typography variant="body2" color="error.main">
  //           Failed to load graph data.
  //         </Typography>
  //       </Paper>
  //     </Box>
  //   );
  // }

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
            Activity
          </Typography>
          <Box
            sx={{
              overflowX: { xxs: "auto", md: "hidden" },
              overflowY: "visible",
              pb: 1,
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
                pb: 0.5,
              }}
            >
              {isLoading ? (
                <Skeleton variant="rounded" height={220} animation="wave" sx={{ bgcolor: "grayscale.100" }} />
              ) : (
                <CustomChart
                  options={chartOptions}
                  series={chartSeries}
                  type="area"
                  height={220}
                  isThemeColors={false}
                />
              )}
                  {/* <CustomChart
                  options={chartOptions}
                  series={chartSeries}
                  type="area"
                  height={220}
                  isThemeColors={false}
                /> */}
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}