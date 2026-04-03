"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import { TransferAndPayments } from "@root/sections/app/transfer-and-payments";
import { useEffect } from "react";
import SumsubVarficationGuard from "@root/guards/sumsub-verification-guard";

const Page: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Transfers & Payments");
    setSubtitle("Enable secure fund transfers and payment execution between accounts.");
  }, [setTitle, setSubtitle]);

  return <TransferAndPayments />;
};

export default SumsubVarficationGuard(Page);

