"use client";
import { BoxLayout } from "@root/components";
import { usePageHeader } from "@root/contexts/page-header-context";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";
import { paths } from "@root/path";
import AddUser from "@root/sections/app/settings/add-user/add-user";
import { useEffect } from "react";

export default function AddUserPage() {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("Settings");
    setSubtitle("Configure system preferences, permissions, and overall platform behaviour.");
    setShowBackButton(true, `${paths?.settings?.base}?activeTab=${SettingTabEnum?.TEAM_PROFILES}`);
    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return (
    <BoxLayout sx={{ m: 2 }}>
      <AddUser />
    </BoxLayout>
  );
}
