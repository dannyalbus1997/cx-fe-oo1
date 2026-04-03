"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import { MassPayout } from "@root/sections/app/mass-payout";
import { useEffect } from "react";
import SumsubVarficationGuard from "@root/guards/sumsub-verification-guard";

const MassPayoutPage: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Mass Payout");
    setSubtitle("Manage and submit large payment batches effortlessly.");
  }, [setTitle, setSubtitle]);

  return <MassPayout />;
};

export default SumsubVarficationGuard(MassPayoutPage);

