import { Box, Typography, Button, Grid2 } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";
import ChipStatus from "@root/components/chips/Chip";
import CallReceivedIcon from "@mui/icons-material/CallReceived";
import CallMadeIcon from "@mui/icons-material/CallMade";

type Transaction = {
  id: string;
  companyName: string;
  status: "Processing" | "Pending" | "Completed";
  transactionId: string;
  amount: number;
  timestamp: string;
  type: "incoming" | "outgoing";
};

const TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    companyName: "Global Trade Partners",
    status: "Processing",
    transactionId: "TXN-001",
    amount: 125000,
    timestamp: "2 mins ago",
    type: "incoming",
  },
  {
    id: "2",
    companyName: "Global Trade Partners",
    status: "Pending",
    transactionId: "TXN-002",
    amount: 63000,
    timestamp: "5 mins ago",
    type: "incoming",
  },
  {
    id: "3",
    companyName: "European Trade GmbH",
    status: "Completed",
    transactionId: "TXN-003",
    amount: -77000,
    timestamp: "10 mins ago",
    type: "outgoing",
  },
  {
    id: "4",
    companyName: "Global Trade Partners",
    status: "Completed",
    transactionId: "TXN-004",
    amount: 97000,
    timestamp: "30 mins ago",
    type: "incoming",
  },
];

const getStatusChipConfig = (status: string) => {
  switch (status) {
    case "Completed":
      return {
        type: "success" as const,
        backgroundColor: undefined,
        textColor: undefined,
      };
    case "Pending":
      return {
        type: "warning" as const,
        backgroundColor: undefined,
        textColor: undefined,
      };
    case "Processing":
      return {
        type: "inherit" as const,
        backgroundColor: "#F5F5F5",
        textColor: "#757575",
      };
    default:
      return {
        type: "default" as const,
        backgroundColor: undefined,
        textColor: undefined,
      };
  }
};

const formatCurrency = (amount: number): string => {
  const sign = amount >= 0 ? "+" : "";
  const formatted = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
  return `${sign}${formatted}`;
};

const RecentTransactions = () => {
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
        minHeight: "400px",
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
      {/* Header */}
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
        <Typography variant="xlBold" sx={{ color: "grayscale.800" }}>
          Recent Transactions
        </Typography>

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

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3.7 }}>
        {TRANSACTIONS.map((transaction, index) => (
          <Grid2
            key={transaction.id}
            container
            spacing={1.5}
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
              alignItems: "center",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
              borderRadius: 1,
              px: 1,
              py: 0.5,
              "&:hover": {
                bgcolor: "action.hover",
              },
            }}
          >
            <Grid2 
              size={{ xxs: 12, sm: 6, md: 6 }}
              display="flex"
              alignItems="center"
              gap={1.5}
              sx={{ flexWrap: { xxs: "wrap", sm: "nowrap" } }}
            >
              <Box
                sx={{
                  width: "40px",
                  height: "40px",
                  minWidth: "40px",
                  minHeight: "40px",
                  borderRadius: "50%",
                  bgcolor: "primary.800",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {transaction.type === "incoming" ? (
                  <CallReceivedIcon
                    sx={{
                      color: "common.white",
                      fontSize: "20px",
                    }}
                  />
                ) : (
                  <CallMadeIcon
                    sx={{
                      color: "common.white",
                      fontSize: "20px",
                    }}
                  />
                )}
              </Box>
              <Typography variant="textSmMedium">
                {transaction.companyName}
              </Typography>

              <ChipStatus
                label={transaction.status}
                type={getStatusChipConfig(transaction.status).type}
                size="small"
                shape="rounded"
                backgroundColor={
                  getStatusChipConfig(transaction.status).backgroundColor
                }
                textColor={getStatusChipConfig(transaction.status).textColor}
                sx={{
                  borderRadius: "4px",
                  px: 1,
                  py: 0.5,
                }}
              />
            </Grid2>

            <Grid2 size={{ xxs: 12, sm: 4, md: 4,  }}>
              <Typography
                variant="textMdMedium"
                sx={{ color: "text.secondary" }}
              >
                {transaction.transactionId}
              </Typography>
            </Grid2>

            <Grid2 size={{ xxs: 12, sm: 2, md: 2,  }}
              
              display="flex"
              flexDirection="column"
              alignItems="flex-end"
            >
              <Typography
                variant="textSmMedium"
                sx={{
                  color: transaction.amount >= 0 ? "success.500" : "error.500",
                  textAlign: "right",
                }}
              >
                {formatCurrency(transaction.amount)}
              </Typography>

              <Typography
                variant="textXs"
                sx={{ color: "text.secondary", textAlign: "right" }}
              >
                {transaction.timestamp}
              </Typography>
            </Grid2>
          </Grid2>
        ))}
      </Box>
    </Box>
  );
};

export default RecentTransactions;
