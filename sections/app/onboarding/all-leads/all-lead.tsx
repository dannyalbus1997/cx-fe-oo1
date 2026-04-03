"use client";
import { Box, Grid2, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import React, { useMemo } from "react";
import { ALL_LEADS_DATA } from "./all-lead.data";
import { useGetOnboardingWidgetsDataQuery } from "@root/services/app/onboarding-api";

const AllLead = () => {
  const { data, isError } = useGetOnboardingWidgetsDataQuery({
    type: "onboarding",
  });

  const cardsData = useMemo(() => {
    return ALL_LEADS_DATA.map((item) => {
      let count: number = 0;
      
      if (data) {
        switch (item.title) {
          case "Today's Leads":
            count = data.todayLeads ?? 0;
            break;
          case "Total Leads":
            count = data.totalLeads ?? 0;
            break;
          case "With Compliance":
            count = data.withCompliance ?? 0;
            break;
          case "Applications Approved":
            count = data.approvedApplications ?? 0;
            break;
          case "With Partner Bank":
            count = data.withPartnerBanks ?? 0;
            break;
          case "Rejected Applications":
            count = data.rejectedApplications ?? 0;
            break;
          default:
            count = 0;
        }
      }

      return {
        ...item,
        count,
      };
    });
  }, [data]);

  if (isError) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 200,
        }}
      >
        <Typography variant="body2" color="error">
          Failed to load widgets data
        </Typography>
      </Box>
    );
  }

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
        <Grid2 size={{ xs: 12, sm: 6 }} key={item.id}>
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
                {item.count}
              </Typography>
            </Box>
          </Paper>
        </Grid2>
      ))}
    </Grid2>
  );
};

export default AllLead;
