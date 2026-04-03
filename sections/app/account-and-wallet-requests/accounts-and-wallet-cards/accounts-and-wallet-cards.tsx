"use client";
import { Box, Grid2, Paper, Skeleton, Typography } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import useAccountsAndWalletCards from "./use-accounts-and-wallet-cards";

const AccountsAndWalletCards = () => {
  const { cardsData, isLoading, isError } = useAccountsAndWalletCards();

  return (
    <Grid2
      container
      spacing={2}
      height="100%"
      columnSpacing={3}
      rowSpacing={3}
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
              gap: 2.5,
              alignItems: "center",
              py: 3,
              px: 2.5,
              borderRadius: 2,
              height: "100%",
              bgcolor: "background.paper",
              boxShadow: "0px 1px 2px rgba(16, 24, 40, 0.05)",
              border: "1px solid",
              borderColor: "grayscale.100",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0px 8px 20px rgba(16, 24, 40, 0.08)",
                borderColor: "primary.100",
              },
            }}
          >
            <Box
              sx={{
                width: 70,
                height: 70,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                borderRadius: "50%",
                bgcolor: item.bgColor,
              }}
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={32}
                height={32}
              />
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Typography variant="textSmMedium" sx={{ color: "grayscale.500" }}>
                {item.title}
              </Typography>
              <Typography variant="xsBold" sx={{ color: "grayscale.950", fontWeight: 700 }}>
                {isLoading ? <Skeleton width={40} /> : isError ? "—" : item.count}
              </Typography>
            </Box>
          </Paper>
        </Grid2>
      ))}
    </Grid2>
  );
};

export default AccountsAndWalletCards;
