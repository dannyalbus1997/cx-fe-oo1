"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import { Details } from "@root/sections/app/users-accounts/tabs/fiat/details";
import { useEffect } from "react";

const DetailsPage: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Accounts");
    setSubtitle("Manage, activate, and oversee all accounts");
  }, [setTitle, setSubtitle]);

  return <Details />;
};

export default DetailsPage;
