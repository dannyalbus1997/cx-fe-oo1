import { Box, Typography, Avatar, Grid2 } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";

type TeamActivityItem = {
  id: string;
  name: string;
  action: string;
  transactionId: string;
  timestamp: string;
  avatarUrl?: string;
  avatarInitials: string;
};

const ACTIVITIES: TeamActivityItem[] = [
  {
    id: "1",
    name: "John Doe",
    action: "Approved transaction",
    transactionId: "TXN-001",
    timestamp: "2 mins ago",
    avatarInitials: "JC",
  },
  {
    id: "2",
    name: "Lisa Johnson",
    action: "Flagged for review",
    transactionId: "TXN-002",
    timestamp: "5 mins ago",
    avatarInitials: "LJ",
  },
  {
    id: "3",
    name: "Emily Davis",
    action: "Completed KYC",
    transactionId: "TXN-003",
    timestamp: "10 mins ago",
    avatarInitials: "ED",
  },
  {
    id: "4",
    name: "Sarah Wilson",
    action: "Rejected application",
    transactionId: "TXN-004",
    timestamp: "30 mins ago",
    avatarInitials: "SW",
  },
  {
    id: "5",
    name: "James Wilson",
    action: "Processing",
    transactionId: "TXN-005",
    timestamp: "56 mins ago",
    avatarInitials: "JW",
  },
];

const TeamActivity = () => {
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
          alignItems: "flex-start",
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
            Team Activity{" "}
          </Typography>
          <Typography
            variant="textSmMedium"
            sx={{
              color: "grayscale.500",
            }}
          >
            (Latest team actions)
          </Typography>
        </Box>

        <Box
          component={motion.div}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            ml: "auto",
            flexShrink: 0,
          }}
        >
          <Box
            component={motion.div}
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [1, 0.8, 1],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            sx={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              bgcolor: "success.500",
            }}
          />
          <Typography
            variant="textMdMedium"
            sx={{
              color: "gray.500",
            }}
          >
            5 Online
          </Typography>
        </Box>
      </Box>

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
                    // fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {activity.name}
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
                    variant="textSm"
                    sx={{
                      color: "grayscale.500",
                    }}
                  >
                    {activity.action}
                  </Typography>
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
  );
};

export default TeamActivity;
