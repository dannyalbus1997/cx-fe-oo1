import { Box, Typography, Grid2, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";

type OnboardingStep = {
  name: string;
  users: number;
  percentage: number;
};

const ONBOARDING_STEPS: OnboardingStep[] = [
  { name: "Application", users: 145, percentage: 92 },
  { name: "Document Upload", users: 128, percentage: 88 },
  { name: "KYB Review", users: 102, percentage: 70 },
  { name: "Compliance Check", users: 84, percentage: 58 },
  { name: "Account Activated", users: 68, percentage: 47 },
];

const CurrentOnboardingStatusBreakdown = () => {
  const theme = useTheme();
  const conversionRate = 47;

  return (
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
        scale: 1.01,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
      sx={{ 
        p: 2, 
        height: "100%",
        minHeight: "430px",
        bgcolor: "common.white", 
        borderRadius: "16px",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
        cursor: "pointer",
        transition: "box-shadow 0.3s ease",
        "&:hover": {
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2, ease: "easeOut" }}
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          pb: 2,
          borderBottom: "1px solid",
          borderColor: "divider",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="xlBold" sx={{ color: "grayscale.800" }}>
          Current Onboarding Status Breakdown
        </Typography>
        <Box
          component={motion.div}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
          sx={{
            px: 1.5,
            py: 0.5,
            bgcolor: "grayscale.100",
            borderRadius: "37px",
            ml: "auto",
            flexShrink: 0,
          }}
        >
          <Typography variant="textXsMedium" sx={{ color: "text.primary" }}>
            {conversionRate}% Conversion Rate
          </Typography>
        </Box>
      </Box>

      {/* Steps List */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {ONBOARDING_STEPS.map((step, index) => (
          <Grid2 
            container  
            spacing={{ xxs: 0.5, md: 2 }} 
            key={index} 
            alignItems="center" 
            component={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ 
              duration: 0.5, 
              delay: 0.4 + index * 0.1, 
              ease: "easeOut" 
            }}
            sx={{ mb: 1 }}
          >
            <Grid2 
              display="flex" 
              alignItems="center" 
              sx={{ 
                justifyContent: { xs: "start", sm: "end" } 
              }}
              size={{ xxs: 12, sm: 2.5 }}
            >
              <Typography variant="textXs" sx={{ color: "grayscale.400" }}>
                {step.name}
              </Typography>
            </Grid2>
            <Grid2 size={{ xxs: 12, sm: 7.5 }}>
              <Box sx={{ position: "relative", overflow: "hidden", borderRadius: 1, bgcolor: "grayscale.200", height: 8 }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${step.percentage}%` }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.5 + index * 0.1, 
                    ease: "easeOut" 
                  }}
                  style={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: theme.palette.success.main,
                    position: "absolute",
                    top: 0,
                    left: 0,
                    zIndex: 1,
                  }}
                />
              </Box>
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 1 }}>
              <Typography variant="textXs" sx={{ color: "grayscale.400" }}>
                {step.users}
              </Typography>
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 1 }}>
              <Typography
                variant="textSmMedium"
                sx={{
                  color: "success.500",
                  textAlign: "right",
                }}
              >
                {step.percentage}%
              </Typography>
            </Grid2>
          </Grid2>
        ))}
      </Box>
    </Box>
  );
};

export default CurrentOnboardingStatusBreakdown;
