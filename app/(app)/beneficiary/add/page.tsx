"use client";

import { usePageHeader } from "@root/contexts/page-header-context";
import { AddBeneficiaries } from "@root/sections/app/beneficiaries/fiat/add-beneficiaries";
// import { AddBeneficiaries } from "@root/sections/app/beneficiaries/add-beneficiaries";
import { useEffect } from "react";

const AddBeneficiariesPage: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle(" Beneficiaries");
    setSubtitle("Manage your payment Recipients ");
  }, [setTitle, setSubtitle]);

  return <AddBeneficiaries />;
};

export default AddBeneficiariesPage;

