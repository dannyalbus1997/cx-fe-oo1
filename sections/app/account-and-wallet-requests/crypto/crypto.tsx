"use client";

import React from "react";
import { Box } from "@mui/material";
import { motion } from "framer-motion";
import { CommonCard, HorizontalTabs } from "@root/components";
import { CRYPTO_ACCOUNT_REQUESTS_TABS_ARRAY } from "./crypto.data";
import { AllCryptoAccountsTable } from "./tabs/all-crypto-accounts-table";
import { ApprovedCryptoAccountsTable } from "./tabs/approved-crypto-table";
import { PendingCryptoAccountsTable } from "./tabs/pending-crypto-table";
import { RejectedCryptoAccountsTable } from "./tabs/rejected-crypto-table";

const Crypto = () => {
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
          tabsArray={CRYPTO_ACCOUNT_REQUESTS_TABS_ARRAY}
          index={0}
          iconPosition="end"
        >
          <AllCryptoAccountsTable />
          <PendingCryptoAccountsTable />
          <ApprovedCryptoAccountsTable />
          <RejectedCryptoAccountsTable />
        </HorizontalTabs>
      </CommonCard>
    </Box>
  );
};

export default Crypto;
