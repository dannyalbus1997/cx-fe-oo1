import React from "react";
import { Box, Grid2 } from "@mui/material";
import { motion } from "framer-motion";
import { CommonCard, HorizontalTabs } from "@root/components";
import { ACCOUNTS_TABS_ARRAY } from "./accounts.data";
import { AccountsCard } from "./accounts-cards";
import { AccountsChart } from "./accounts-chart";
import { AllAccountsTable, ActiveAccountsTable, UnderReviewTable, FreezingOrderTable, BlockedTable, OffBoardedTable } from "./Tabs";

const Accounts = () => {
  return (
    <Box>
      <Grid2 
        container 
        spacing={2} 
        component={motion.div}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        sx={{ py: { xs: 1, sm: 2, md: 3 } }}
      >
          <Grid2 size={{ xs: 12, lg: 6 }}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              <AccountsCard />
            </Box>
          </Grid2>
          <Grid2 size={{ xs: 12, lg: 6 }}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            >
              <AccountsChart />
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
            tabsArray={ACCOUNTS_TABS_ARRAY}
            index={0}
            iconPosition="end"
          >
            <AllAccountsTable />
            <ActiveAccountsTable />
            <UnderReviewTable />
            <FreezingOrderTable />
            <BlockedTable />
            <OffBoardedTable /> 
          </HorizontalTabs>
        </CommonCard>
      </Box>
    </Box>
  );
};

export default Accounts;
