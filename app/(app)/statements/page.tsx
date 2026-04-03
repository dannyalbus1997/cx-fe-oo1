"use client";

import React, { useEffect } from "react";
import { usePageHeader } from "@root/contexts/page-header-context";
import { StatementsPageSection } from "@root/sections/app/statements";
import SumsubVarficationGuard from "@root/guards/sumsub-verification-guard";

const StatementsPage: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Statements");
    setSubtitle("Generate and download your statements with ease.");
  }, [setTitle, setSubtitle]);

  return <StatementsPageSection />;
};

export default SumsubVarficationGuard(StatementsPage);
