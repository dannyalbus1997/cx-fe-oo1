"use client";

import React from "react";
import { Box } from "@mui/material";
import { motion } from "framer-motion";
import { CommonCard, HorizontalTabs } from "@root/components";
import { FIAT_ACCOUNT_REQUESTS_TABS_ARRAY } from "./fiat.data";
import { AllFiatAccountsTable } from "./tabs/all-fiat-accounts-table";
import { PendingFiatAccountsTable } from "./tabs/pending-fiat-accounts-table";
import { ApprovedFiatAccountsTable } from "./tabs/approved-fiat-accounts-table";
import { RejectedFiatAccountsTable } from "./tabs/rejected-fiat-accounts-table";

const Fiat = () => {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
      whileHover={{
        scale: 1.01,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
    >
      <CommonCard
        sx={{
          transition: "box-shadow 0.3s ease",
          "&:hover": {
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
          },
        }}
      >
        <HorizontalTabs
          tabsArray={FIAT_ACCOUNT_REQUESTS_TABS_ARRAY}
          index={0}
          iconPosition="end"
        >
          <AllFiatAccountsTable />
          <PendingFiatAccountsTable />
          <ApprovedFiatAccountsTable />
          <RejectedFiatAccountsTable />
        </HorizontalTabs>
      </CommonCard>
    </Box>
  );
};

export default Fiat;
