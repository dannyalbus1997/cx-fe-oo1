"use client";

import { usePageHeader } from "@root/contexts/page-header-context";
import { useEffect } from "react";
// import { Beneficiaries } from "@root/sections/app/beneficiaries";
import SumsubVarficationGuard from "@root/guards/sumsub-verification-guard";
import Beneficiaries from "@root/sections/app/beneficiaries";

 function BeneficiaryPage() {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Beneficiaries");
    setSubtitle("Manage your Payment Recipients ");
  }, [setTitle, setSubtitle]);

  return <Beneficiaries />;
}
export default SumsubVarficationGuard(BeneficiaryPage);