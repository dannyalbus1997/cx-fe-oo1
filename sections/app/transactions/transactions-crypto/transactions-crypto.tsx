"use client";

import { Box, Grid2 } from "@mui/material";
import { CommonCard, HorizontalTabs } from "@root/components";
import { motion } from "framer-motion";
import { useState } from "react";
import { AllTable } from "./Tabs/all-table";
import { CompletedTable } from "./Tabs/completed-table";
import { ComplianceTable } from "./Tabs/compliance-table";
import { DeclinedTable } from "./Tabs/declined-table";
import { ReceivablesTable } from "./Tabs/receivables-table";
import { ServiceProviderTable } from "./Tabs/service-provider-table";
import { TransactionChart } from "./transaction-chart";
import { TransactionWidgets } from "./transaction-widgets";
import { TRANSACTIONS_TABS_ARRAY, TRANSACTIONS_TAB_STATUS_MAP } from "./transactions-crypto.data";
import useTransactionCrypto from "./use-transactions-crypto";

const TransactionsCrypto = () => {
  const { transactionsGraphData, transactionsWidgetsData } = useTransactionCrypto();

  const [tabIndex, setTabIndex] = useState(0);
  const status = TRANSACTIONS_TAB_STATUS_MAP[tabIndex];

  return (
    <Box>
      <Grid2
        container
        spacing={2}
        component={motion.div}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        sx={{ mt: 3 }}
      >
        <Grid2 size={{ xs: 12, lg: 6 }}>
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <TransactionWidgets data={transactionsWidgetsData} />
          </Box>
        </Grid2>
        <Grid2 size={{ xs: 12, lg: 6 }}>
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <TransactionChart data={transactionsGraphData} />
          </Box>
        </Grid2>
      </Grid2>

      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        whileHover={{
          scale: 1.01,
          transition: {
            duration: 0.3,
            ease: "easeOut",
          },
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
            tabsArray={TRANSACTIONS_TABS_ARRAY}
            index={tabIndex}
            onChange={setTabIndex}
            iconPosition="end"
          >
            <AllTable status={status} />
            {/* <AllTable status={status} /> */}
            <ComplianceTable status={status} />
            <ServiceProviderTable status={status} />
            {/* <CryptoTable /> */}
            <CompletedTable status={status} />
            {/* <PendingTransactionCBTable /> */}
            <DeclinedTable status={status} />
            {/* <AllTable status={status} /> */}
            <ReceivablesTable />
          </HorizontalTabs>
        </CommonCard>
      </Box>
    </Box>
  );
};

export default TransactionsCrypto;

