"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import Settings from "@root/sections/app/settings/settings";
import { useEffect } from "react";

export default function SettingsPage() {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Settings");
    setSubtitle(
      "Configure system preferences, permissions, and overall platform behaviour.",
    );
  }, [setTitle, setSubtitle]);
  return (
    <div>
      <Settings />
    </div>
  );
}
