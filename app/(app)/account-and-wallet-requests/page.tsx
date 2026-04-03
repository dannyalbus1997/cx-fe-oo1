"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import { useEffect } from "react";
import { AccountAndWalletRequests } from "@root/sections/app/account-and-wallet-requests";
const Page: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Account & Wallet Requests");
    setSubtitle("Manage and review user requests for fiat account creation and crypto wallet generation.");
  }, [setTitle, setSubtitle]);
  return <AccountAndWalletRequests />;
};

export default Page;
