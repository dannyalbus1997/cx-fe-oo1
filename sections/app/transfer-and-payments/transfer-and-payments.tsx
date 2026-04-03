"use client";

import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { CommonCard } from "@root/components";
import { PaymentsListTable } from "./payments-list-view";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";

const TransferAndPayments = () => {
  const router = useRouter();

  const handleMakePayment = () => {
    router.push(paths.makePayment);
  };

  return (
    <Box>
      {/* Header Section */}
      <Stack
        component={motion.div}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ 
          my: 3,
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          gap: { xs: 2, sm: 0 }
        }}
      >
        <Box>
          <Typography variant="xsBold" color="primary.light">
            Payments
          </Typography><br/>
          <Typography variant="textMd" color="grayscale.500" sx={{ mt: 0.5 }}>
            Process payments and move funds between internal and external accounts.
          </Typography>
        </Box>
        <Box
          component={motion.div}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
          sx={{ width: { xs: "100%", sm: "auto" } }}
        >
          <Button
            variant="contained"
            onClick={handleMakePayment}
            sx={{
              textTransform: "none",
              fontWeight: 400,
              fontSize: "1.4rem",
              width: { xs: "100%", sm: "auto" },
            }}
            size="small"
          >
            Make a Payment
          </Button>
        </Box>
      </Stack>

      {/* Scheduled Payments Table */}
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      >
        <CommonCard>
          <PaymentsListTable />
        </CommonCard>
      </Box>
    </Box>
  );
};

export default TransferAndPayments;

