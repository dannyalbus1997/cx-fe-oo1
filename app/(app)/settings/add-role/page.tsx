"use client";

import { BoxLayout } from "@root/components";
import { usePageHeader } from "@root/contexts/page-header-context";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";
import { paths } from "@root/path";
import AddRole from "@root/sections/app/settings/add-role/add-role";
import { useEffect } from "react";

export default function AddRolePage() {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();
  useEffect(() => {
    setTitle("Settings");
    setSubtitle("Configure system preferences, permissions, and overall platform behaviour.");
    setShowBackButton(true, `${paths?.settings?.base}?activeTab=${SettingTabEnum?.ROLES}`);
    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);
  
  return (
    <BoxLayout sx={{ m: 2 }}>
      <AddRole />
    </BoxLayout>
  );
}
