"use client";

import React, { useEffect } from "react";
import { usePageHeader } from "@root/contexts/page-header-context";
import { CryptoExchangeSection } from "@root/sections/app/crypto-exchange";
import SumsubVarficationGuard from "@root/guards/sumsub-verification-guard";

const CryptoExchangePage: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Crypto Exchange");
    setSubtitle("Convert your fiat currency to cryptocurrency instantly.");
  }, [setTitle, setSubtitle]);

  return <CryptoExchangeSection />;
};

export default SumsubVarficationGuard(CryptoExchangePage);
