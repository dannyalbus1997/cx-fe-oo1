"use client";

import { Box } from "@mui/material";

import { HorizontalTabs } from "@root/components";

import MonthlyFeesInvoicesTab from "./tabs/monthly-fees-invoices-tab";
import OnboardingInvoicesTab from "./tabs/onboarding-invoices-tab";

function SuperAdminInvoices() {
  return (
    <Box>
      <HorizontalTabs
        tabsArray={[{ name: "Onboarding" }, { name: "Monthly Fees" }]}
        index={0}
      >
        <Box sx={{ pt: 3 }}>
          <OnboardingInvoicesTab />
        </Box>
        <Box sx={{ pt: 3 }}>
          <MonthlyFeesInvoicesTab />
        </Box>
      </HorizontalTabs>
    </Box>
  );
}

export default SuperAdminInvoices;
