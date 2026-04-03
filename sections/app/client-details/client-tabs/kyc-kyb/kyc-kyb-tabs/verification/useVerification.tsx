"use client";
import { useState, useMemo } from "react";

const useVerification = () => {
  const [selectedTab, setSelectedTab] = useState<"sumsub" | "cosmonyx" | "verification-history">(
    "verification-history"
  );

  const tabsArray = [
    { name: "Verification History" },
    { name: "SumSub Documents" },
    { name: "CosmonyX Documents" },
  ];

  // Map string values to indices
  const tabIndexMap: Record<string, number> = {
    "verification-history": 0,
    "sumsub": 1,
    "cosmonyx": 2,
  };

  // Map indices to string values
  const indexToTabMap: Record<number, "verification-history" | "sumsub" | "cosmonyx"> = {
    0: "verification-history",
    1: "sumsub",
    2: "cosmonyx",
  };

  const currentIndex = useMemo(() => tabIndexMap[selectedTab] || 0, [selectedTab]);

  const handleTabChange = (index: number) => {
    const tabValue = indexToTabMap[index];
    if (tabValue) {
      setSelectedTab(tabValue);
    }
  };

  return {
    selectedTab,
    setSelectedTab,
    tabsArray,
    currentIndex,
    handleTabChange,
  };
};

export default useVerification;
