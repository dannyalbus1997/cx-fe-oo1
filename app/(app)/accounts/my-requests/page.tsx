"use client";
import { useEffect } from "react";
import { paths } from "@root/path";
import { usePageHeader } from "@root/contexts/page-header-context";
import { MyRequests } from "@root/sections/app/users-accounts/tabs/fiat/my-requests";

const MyRequestsPage: React.FC = () => {
  const { setTitle, setSubtitle,setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("My Account Requests");
    setSubtitle("Monitor account balance, control limits, and track incoming and outgoing transactions");
    setShowBackButton(true, paths?.accounts);

    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle,setShowBackButton]);

  return <MyRequests />;
};

export default MyRequestsPage;
