"use client";

import { usePageHeader } from "@root/contexts/page-header-context";
import { paths } from "@root/path";
import { AddCryptoBeneficiary } from "@root/sections/app/beneficiaries/crypto/add-crypto-beneficiary";
import { useEffect } from "react";

const AddBeneficiariesPage: React.FC = () => {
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

  return <AddCryptoBeneficiary />;
};

export default AddBeneficiariesPage;

