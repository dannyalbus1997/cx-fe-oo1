"use client";
import { Box, Grid2, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";
import { TRANSACTION_WIDGETS_DATA } from "./transaction-widgets.data";

const TransactionWidgets = ({ data }: { data: any }) => {
  const widgetCounts = data?.data || {};

  return (
    <Grid2 container spacing={2} height="100%" columnSpacing={3} rowSpacing={2} sx={{ flex: 1 }}>
      {TRANSACTION_WIDGETS_DATA.map((item, index) => {
        const count = widgetCounts[item.key] ?? 0;

        return (
          <Grid2 size={{ xs: 12, sm: 12, md: 6 }} key={item.id}>
            <Paper
              component={motion.div}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{
                scale: 1.05,
                y: -8,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              sx={{ display: "flex", alignItems: "center", p: 2, gap: 2 }}
            >
              <Box component="img" src={item.icon.src} sx={{ width: 70, height: 70 }} />
              <Box>
                <Typography>{item.title}</Typography>
                <Typography>{count}</Typography>
              </Box>
            </Paper>
          </Grid2>
        );
      })}
    </Grid2>
  );
};

export default TransactionWidgets;
