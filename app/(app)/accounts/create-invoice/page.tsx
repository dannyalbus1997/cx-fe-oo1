"use client";

import React, { useEffect } from "react";
import { usePageHeader } from "@root/contexts/page-header-context";
import { CreateInvoicePageSection } from "@root/sections/app/client-details/create-invoice";

const CreateInvoicePage: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Onboarding");
    setSubtitle(
      "Smart onboarding that moves your clients from signup to activation.",
    );
  }, [setTitle, setSubtitle]);

  return <CreateInvoicePageSection />;
};

export default CreateInvoicePage;
