"use client";
import { BoxLayout } from "@root/components";
import { usePageHeader } from "@root/contexts/page-header-context";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";
import { paths } from "@root/path";
import AddFeeProfile from "@root/sections/app/settings/Tabs/fee-profile/add-fee-profile/add-fee-profile";
import { useEffect } from "react";

export default function AddFeeProfilePage() {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("Settings");
    setSubtitle(
      "Configure system preferences, permissions, and overall platform behaviour."
    );
    setShowBackButton(true, `${paths?.settings?.base}?activeTab=${SettingTabEnum?.FEE_PROFILES}`);

    return () => {
      setShowBackButton(false);
    };

  }, [setTitle, setSubtitle, setShowBackButton]);

  return (
    <BoxLayout sx={{ m: 2 }}>
      <AddFeeProfile />
    </BoxLayout>
  );
}
