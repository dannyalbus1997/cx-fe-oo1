"use client";

import { usePageHeader } from "@root/contexts/page-header-context";
import { paths } from "@root/path";
import { ViewFiatBeneficiaries } from "@root/sections/app/beneficiaries/fiat/view-fiat-beneficiaries";
// import { ViewBeneficiaries } from "@root/sections/app/beneficiaries/view-beneficiaries";
import { useEffect } from "react";

const ViewBeneficiariesPage: React.FC = () => {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("View Beneficiaries");
    setSubtitle("View and manage your payment recipients");
    setShowBackButton(true, paths.beneficiary.base);

    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return <ViewFiatBeneficiaries />;
};

export default ViewBeneficiariesPage;

