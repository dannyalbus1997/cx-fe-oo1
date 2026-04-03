"use client";
import { useEffect } from "react";
import { BoxLayout } from "@root/components";
import { usePageHeader } from "@root/contexts/page-header-context";
import DeductionDetails from "@root/sections/app/settings/Tabs/account-integration-fee/deduction-details/deduction-details";

export default function DeductionFormPage() {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Settings");
    setSubtitle(
      "Configure system preferences, permissions, and overall platform behaviour."
    );
  }, [setTitle, setSubtitle]);

  return (
    <BoxLayout sx={{ m: 2 }}>
      <DeductionDetails />
    </BoxLayout>
  );
}
