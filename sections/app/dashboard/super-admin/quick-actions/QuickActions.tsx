import React from "react";
import { Box, Typography, Grid2 } from "@mui/material";
import { motion } from "framer-motion";
import {
  AlertIcon,
  BankIcon,
  BusinessIcon,
  PandingIcon,
  ReportIcon,
} from "@root/components";

type QuickActionItem = {
  id?: string;
  title?: string;
  description?: string;
  count?: number;
  icon?: any;
};

const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: "new-business",
    title: "New Business",
    description: "Onboard B2B Client",
    count: 16,
    icon: <BusinessIcon width="24px" height="24px" />,
  },
  {
    id: "pending-approvals",
    title: "Pending Approvals",
    description: "Transactions awaiting",
    count: 7,
    icon: <PandingIcon width="24px" height="24px" />,
  },
  {
    id: "general-report",
    title: "General Report",
    description: "Compliance & analytics",
    count: 4,
    icon: <ReportIcon width="24px" height="24px" />,
  },
  {
    id: "service-provider",
    title: "Service Provider",
    description: "UK & EU Integrations",
    count: 2,
    icon: <BankIcon width="24px" height="24px" />,
  },
  {
    id: "security-alerts",
    title: "Security Alerts",
    description: "Review flagged items",
    count: 12,
    icon: <AlertIcon width="24px" height="24px" />,
  },
  {
    id: "open-cases",
    title: "Open Cases",
    description: "Cases needing attention",
    count: 0,
    icon: <AlertIcon  width="24px" height="24px" />,
  },
];

const QuickActions = () => {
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
      sx={{
        p: 2,
        bgcolor: "common.white",
        borderRadius: "16px",
      }}
    >
      <Typography 
        component={motion.span}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2, ease: "easeOut" }}
        variant="xlBold" sx={{ color: "grayscale.800" }}
      >
        Quick Actions
      </Typography>

      <Grid2 container spacing={2} mt={"16px"}>
        {QUICK_ACTIONS.map((action, index) => (
          <Grid2 key={action.id} size={{ xxs: 12, sm: 6, lg: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.4, 
                delay: 0.3 + index * 0.05, 
                ease: "easeOut" 
              }}
              whileHover={{
                scale: 1.03,
                y: -8,
                transition: {
                  duration: 0.3,
                  ease: "easeOut",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: "background.paper",
                  border: "1px solid #E0E0E0",
                  boxShadow: "0px 1px 2px rgba(16, 24, 40, 0.05)",
                  cursor: "pointer",
                  transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                  "&:hover": {
                    boxShadow: "0px 8px 20px rgba(16, 24, 40, 0.15)",
                    borderColor: "primary.300",
                  },
                }}
              >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box
                  sx={{
                    border: "1px solid",
                    borderColor: "grayscale.300",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    p: "8px",
                  }}
                >
                  {action.icon}
                </Box>

                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 0.2 }}
                >
                  <Typography variant="textMdBold" sx={{ color: "grayscale.950" }}>{action.title}</Typography>
                  <Typography variant="textXs" sx={{ color: "grayscale.500" }}>
                    {action.description}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "100%",
                  bgcolor: "primary.800",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  p: "8px",
                }}
              >
                <Typography
                  variant="textXsMedium"
                  sx={{ color: "common.white" }}
                >
                  {action?.count?.toString().padStart(2, "0")}
                </Typography>
              </Box>
            </Box>
            </motion.div>
          </Grid2>
        ))}
      </Grid2>
    </Box>
  );
};

export default QuickActions;
