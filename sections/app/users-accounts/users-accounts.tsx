"use client";

import React from "react";
import { Fiat } from "./tabs/fiat";
import { Crypto } from "./tabs/crypto";
import { BoxLayout, HorizontalTabs } from "@root/components";
import { USER_ACCOUNTS_TABS_ARRAY } from "./users-accounts.data";

const UserAccounts = () => {
  return (
    <BoxLayout customStyles={{ py: 2 }}>
      <HorizontalTabs
        tabsArray={USER_ACCOUNTS_TABS_ARRAY}
        index={0}
        iconPosition="end"
      >
        <Fiat />
        <Crypto />
      </HorizontalTabs>
    </BoxLayout>
  );
};

export default UserAccounts;
