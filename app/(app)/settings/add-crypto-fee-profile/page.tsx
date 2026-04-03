"use client";

import { BoxLayout } from "@root/components";
import { usePageHeader } from "@root/contexts/page-header-context";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";
import { paths } from "@root/path";
import AddCryptoFeeProfile from "@root/sections/app/settings/Tabs/fee-profile/add-crypto-fee-profile/add-crypto-fee-profile";
import { useEffect } from "react";

export default function AddCryptoFeeProfilePage() {
  const { setShowBackButton } = usePageHeader();

  useEffect(() => {
    setShowBackButton(
      true,
      `${paths?.settings?.base}?activeTab=${SettingTabEnum?.FEE_PROFILES}`
    );

    return () => {
      setShowBackButton(false);
    };
  }, [setShowBackButton]);

  return (
    <BoxLayout sx={{ m: 2 }}>
      <AddCryptoFeeProfile />
    </BoxLayout>
  );
}
