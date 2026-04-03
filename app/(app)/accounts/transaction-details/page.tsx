"use client";

import { useEffect } from "react";
import { paths } from "@root/path";
import { usePageHeader } from "@root/contexts/page-header-context";
import TransactionDetailsPageContent from "@root/sections/app/users-accounts/tabs/crypto/transaction-details/transaction-details";

const TransactionDetailsPage: React.FC = () => {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("Transaction Details");
    setSubtitle("View transaction details, comments, and documents");
    setShowBackButton(true, paths?.accounts);

    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return <TransactionDetailsPageContent />;
};

export default TransactionDetailsPage;
