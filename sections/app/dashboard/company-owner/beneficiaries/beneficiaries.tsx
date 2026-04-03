import { Box, Typography, Avatar, Grid2, Button } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";

type TeamActivityItem = {
  id?: string;
  name?: string;
  action?: string;
  transactionId?: string;
  timestamp?: string;
  avatarUrl?: string;
  avatarInitials?: string;
  currency?: string;
};

const ACTIVITIES: TeamActivityItem[] = [
  {
    id: "1",
    name: "Supplier Co.Ltd",
    currency: "USD",
    transactionId: "SEPA",
    timestamp: "10 mins ago",
    avatarInitials: "ED",
  },
  {
    id: "2",
    name: "Echotech Co.Ltd",
    currency: "GBP",
    transactionId: "SWIFT",
    timestamp: "10 mins ago",
    avatarInitials: "ED",
  },
  {
    id: "3",
    name: "Supplier Co.Ltd",
    currency: "GBP",
    transactionId: "UK FASTER",
    timestamp: "10 mins ago",
    avatarInitials: "ED",
  },
  {
    id: "4",
    name: "Nordic solutions  Co.Ltd",
    currency: "EUR",
    transactionId: "CHAPS INT",
    timestamp: "10 mins ago",
    avatarInitials: "ED",
  },
];

const Beneficiaries = () => { 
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
        display: "flex",
        flexDirection: "column",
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
          mb: 2,
          pb: 2,
          borderBottom: "1px solid",
          borderColor: "divider",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="xlBold" sx={{ color: "grayscale.800" }}>
            Beneficiaries{" "} 
          </Typography>
        </Box>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
        >
          <Button
            variant="outlined"
            size="small"
            sx={{
              borderColor: "#E0E0E0",
              bgcolor: "#F5F5F5",
              color: "text.primary",
              textTransform: "none",
              ml: "auto",
              flexShrink: 0,
              "&:hover": {
                bgcolor: "#F5F5F5",
                borderColor: "#E0E0E0",
              },
            }}
          >
            View All
          </Button>
        </motion.div>
      </Box>

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <Grid2 container spacing={1}>
        {ACTIVITIES.map((activity, index) => (
          <React.Fragment key={activity.id}>
            <Grid2 
              size={{ xxs: 12, sm: 9, md: 10 }} 
              component={motion.div}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.4, 
                delay: 0.4 + index * 0.1, 
                ease: "easeOut" 
              }}
              whileHover={{
                x: 5,
                transition: {
                  duration: 0.3,
                  ease: "easeOut",
                },
              }}
              sx={{ 
                mb: 1,
                cursor: "pointer",
                borderRadius: 1,
                px: 1,
                py: 0.5,
                transition: "background-color 0.3s ease",
                "&:hover": {
                  bgcolor: "action.hover",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: { xxs: "flex-start", sm: "center" },
                  gap: { xxs: 0.5, sm: "14px" },
                  flexDirection: { xxs: "column", sm: "row" },
                  flexWrap: { xxs: "wrap", md: "nowrap" },
                }}
              >
                <Avatar
                  src={activity.avatarUrl}
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: "",
                    flexShrink: 0,
                  }}
                >
                  {activity.avatarInitials}
                </Avatar>

                <Typography
                  variant="textSmBold"
                  sx={{
                    color: "grayscale.900",
                    flexShrink: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.2,
                  }}
                >
                  {activity.name}
                  <Typography variant="textSm" sx={{ color: "grayscale.500" }}>
                    {activity.currency}
                  </Typography>
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xxs: "column", sm: "row" },
                    gap: { xxs: 0.5, sm: "14px" },
                    alignItems: { xxs: "flex-start", sm: "center" },
                  }}
                >
                  <Typography
                    variant="textSmMedium"
                    sx={{
                      color: "primary.800",
                    }}
                  >
                    {activity.transactionId}
                  </Typography>
                </Box>
              </Box>
            </Grid2>

            <Grid2 
              textAlign="right" 
              size={{ xxs: 12, sm: 3, md: 2 }} 
              component={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.4, 
                delay: 0.4 + index * 0.1, 
                ease: "easeOut" 
              }}
              sx={{ mb: 2 }}
            >
              <Typography
                variant="textSm"
                sx={{
                  color: "grayscale.500",
                }}
              >
                {activity.timestamp}
              </Typography>
            </Grid2>
          </React.Fragment>
        ))}
      </Grid2>
      </Box>
    </Box>
  );
};

export default Beneficiaries;
