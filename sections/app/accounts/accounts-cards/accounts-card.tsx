"use client";
import { Box, Grid2, Paper, Skeleton, Typography } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";
import useAccountsCard from "./use-accounts-card";

const AccountsCard = () => {
  const { cardsData, isLoading } = useAccountsCard();

  return (
    <Grid2
      container
      spacing={2}
      height="100%"
      columnSpacing={3}
      rowSpacing={2}
      sx={{ flex: 1 }}
    >
      {cardsData.map((item, index) => (
        <Grid2 size={{ xs: 12, sm: 6, md: 4, lg: 6 }} key={item.id}>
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
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            }}
            elevation={0}
            sx={{
              display: "flex",
              gap: 2,
              alignItems: "center",
              p: 3,
              borderRadius: 2,
              height: "100%",
              bgcolor: "background.paper",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              cursor: "pointer",
              transition: "box-shadow 0.3s ease",
              "&:hover": {
                boxShadow: "0 8px 30px rgba(0, 0, 0, 0.15)",
              },
            }}
          >
            <Box
              component="img"
              src={item.icon.src}
              sx={{ width: 70, height: 70 }}
            />
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Typography variant="textSmMedium" color="grayscale.400">
                {item.title}
              </Typography>
              <Typography variant="xsBold" color="grayscale.800">
                {isLoading ? <Skeleton /> : item.count}
              </Typography>
            </Box>
          </Paper>
        </Grid2>
      ))}
    </Grid2>
  );
};

export default AccountsCard;
