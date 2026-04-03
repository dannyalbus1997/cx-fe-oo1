"use client";

import { useEffect } from "react";

import { usePageHeader } from "@root/contexts/page-header-context";
import { SuperAdminInvoices } from "@root/sections/app/invoices";

const Page: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Invoices");
    setSubtitle("Manage, create, and track all client invoices in one place.");
  }, [setTitle, setSubtitle]);


  return <SuperAdminInvoices />;
};

export default Page;
