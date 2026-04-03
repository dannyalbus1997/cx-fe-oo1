"use client";

import { Box } from "@mui/material";
import { HorizontalTabs } from "@root/components";
import { useState } from "react";
import TransactionsFlat from "../transactions";
import TransactionsCrypto from "../transactions-crypto/transactions-crypto";

const MAIN_TABS = [{ name: "Flat" }, { name: "Crypto" }];

const TransactionsMain = () => {
  const [tabIndex, setTabIndex] = useState(0);

  return (
    <Box>
      <HorizontalTabs
        tabsArray={MAIN_TABS}
        index={tabIndex}
        onChange={setTabIndex}
      >
        <TransactionsFlat />
        <TransactionsCrypto />
      </HorizontalTabs>
    </Box>
  );
};

export default TransactionsMain;
