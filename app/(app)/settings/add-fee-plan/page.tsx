"use client";
import { BoxLayout } from "@root/components";
import { usePageHeader } from "@root/contexts/page-header-context";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";
import { paths } from "@root/path";
import AddFeePlan from "@root/sections/app/settings/Tabs/account-integration-fee/add-fee-plan/add-fee-plan";
import { useEffect } from "react";

export default function AddFeePlanPage() {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("Settings");
    setSubtitle(
      "Configure system preferences, permissions, and overall platform behaviour."
    );
    setShowBackButton(true, `${paths?.settings?.base}?activeTab=${SettingTabEnum?.ACCOUNT_INTEGRATION_FEE}`);
    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return (
    <BoxLayout sx={{ m: 2 }}>
      <AddFeePlan />
    </BoxLayout>
  );
}
