"use client";

import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { usePageHeader } from "@root/contexts/page-header-context";
import { ViewInvoice } from "@root/sections/app/invoices/view-invoice";

const ViewInvoicePage: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  useEffect(() => {
    setTitle("Invoice Details");
    setSubtitle("View detailed information of the selected invoice.");
  }, [setTitle, setSubtitle]);

  return <ViewInvoice id={id} />;
};

export default ViewInvoicePage;
