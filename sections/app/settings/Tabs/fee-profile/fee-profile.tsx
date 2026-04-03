"use client";

import React, { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import { ChildrenCard } from "@root/components";
import FeeProfileContent from "./fee-profile-content";

type TabType = "fiat" | "crypto";

function FeeProfile() {
  const [activeTab, setActiveTab] = useState<TabType>("fiat");

  const handleTabChange = (_event: React.SyntheticEvent, newValue: TabType) => {
    setActiveTab(newValue);
  };

  return (
    <ChildrenCard
      title="Fee Profiles"
      subtitle="Set and manage fees for fiat and crypto transfer."
    >
      <Box sx={{ borderBottom: 2, borderColor: "#E7E9EB", mb: 2 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Fiat" value="fiat" />
          <Tab label="Crypto" value="crypto" />
        </Tabs>
      </Box>

      <FeeProfileContent type={activeTab} />
    </ChildrenCard>
  );
}

export default FeeProfile;
