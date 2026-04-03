import { BoxLayout, HorizontalTabs } from "@root/components";
import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import {
  HomeTab,
  KycKybTab,
  AccountDetailsTab,
  EmailsTab,
  WalletsTab,
  CasesTab,
  TransactionDocumentsTab,
  InvoicesTab,
  ReviewTab,
  LogsTab,
} from "./client-tabs";
import { ChecklistTab } from "./client-tabs/kyc-kyb/kyc-kyb-tabs";

const A_C_DETAILS_TAB_INDEX = 2; // A/C Details is the 3rd tab (0-based index 2)

const ClientDetails = () => {
  const searchParams = useSearchParams();
  const [showDetailView, setShowDetailView] = useState(false);
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  // Open A/C Details (tab 2) when URL has tab=2 or tab=ac-details
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam === "2" || tabParam === "ac-details") {
      setActiveTabIndex(A_C_DETAILS_TAB_INDEX);
    }
  }, [searchParams]);

  const tabsArray = [
    { name: "Home" },
    { name: "KYC/KYB" },
    { name: "A/C Details" },
    { name: "Emails" },
    { name: "Wallets" },
    { name: "Cases" },
    { name: "Transaction Documents" },
    { name: "Invoices" },
    { name: "Review" },
    { name: "Logs" },
  ];

  if (showDetailView) {
    return (
      <BoxLayout
        customStyles={{
          marginTop: "24px",
        }}
      >
        <ChecklistTab
          onDetailViewChange={setShowDetailView}
          initialShowDetail={true}
        />
      </BoxLayout>
    );
  }

  return (
    <BoxLayout
      customStyles={{
        marginTop: "24px",
        "& .tab_wrapper .tab_root": {
          padding: "15px 30px !important",
        },
      }}
    >
      <HorizontalTabs
        tabsArray={tabsArray}
        index={activeTabIndex}
        onChange={(index) => setActiveTabIndex(index)}
      >
        <HomeTab
          onNavigateToLogs={() => setActiveTabIndex(9)}
          onNavigateToAccountDetails={() => setActiveTabIndex(2)}
        />
        <KycKybTab onShowDetailViewChange={setShowDetailView} />
        <AccountDetailsTab />
        <EmailsTab />
        <WalletsTab />
        <CasesTab />
        <TransactionDocumentsTab />
        <InvoicesTab />
        <ReviewTab />
        <LogsTab />
      </HorizontalTabs>
    </BoxLayout>
  );
};

export default ClientDetails;
