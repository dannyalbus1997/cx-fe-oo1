"use client";

import { usePageHeader } from "@root/contexts/page-header-context";
import SumsubVarficationGuard from "@root/guards/sumsub-verification-guard";
import CurrencyExchange from "@root/sections/app/currency-exchange/currency-exchange";
import { useEffect } from "react";

 function Page() {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Currency Exchange");
    setSubtitle("Exchange between different fiat currencies");
  }, [setTitle, setSubtitle]);

  return <CurrencyExchange />;
}
export default SumsubVarficationGuard(Page);