"use client";

import { usePageHeader } from "@root/contexts/page-header-context";
import { paths } from "@root/path";
import ViewCryptoBeneficiary from "@root/sections/app/beneficiaries/crypto/view-crypto-beneficiary/view-crypto-beneficiary";
import { useEffect } from "react";

const ViewBeneficiariesPage: React.FC = () => {
  const { setTitle, setSubtitle,setShowBackButton } = usePageHeader();

useEffect(() => {
    setTitle("Beneficiaries");
    setSubtitle(
      "Manage your payment Recipients.",
    );
    setShowBackButton(true, paths.beneficiary.base);

    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return <ViewCryptoBeneficiary />;
};

export default ViewBeneficiariesPage;

