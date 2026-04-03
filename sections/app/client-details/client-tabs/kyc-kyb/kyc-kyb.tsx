import {
  ChecklistIcon,
  ScanIcon,
  VerificationChecklistIcon,
  VerticalTabs,
} from "@root/components";
import React, { useState } from "react";
import { ApplicationReviewTab, ChecklistTab, VerificationTab } from "./kyc-kyb-tabs";

interface KycKybTabProps {
  onShowDetailViewChange?: (showDetail: boolean) => void;
}

const KycKybTab = ({ onShowDetailViewChange }: KycKybTabProps) => {
  const [hideTabs, setHideTabs] = useState(false);
  const data = [
    { name: "Application Review" },
    { name: "Verification" },
    { name: "Check List" },
  ];

  const handleDetailViewChange = (isDetailView: boolean) => {
    setHideTabs(isDetailView);
    // Notify parent component to hide horizontal tabs
    onShowDetailViewChange?.(isDetailView);
  };

  const renderContent = (
    filteredData: Record<string, any>[],
    activeTab: string,
  ): JSX.Element => {
    if (activeTab === "Application Review") {
      return <ApplicationReviewTab />;
    }
    if (activeTab === "Verification") {
      return <VerificationTab />;
    }
    if (activeTab === "Check List") {
      return <ChecklistTab onDetailViewChange={handleDetailViewChange} />;
    }
    return <React.Fragment />;
  };

  // When in detail view, hide the tabs and show only the checklist content
  if (hideTabs) {
    return (
      <ChecklistTab
        onDetailViewChange={handleDetailViewChange}
        initialShowDetail={true}
      />
    );
  }

  return (
    <>
      <VerticalTabs
        title="Settings"
        tabsArray={[
          { name: "Application Review", icon: <ScanIcon /> },
          { name: "Verification", icon: <VerificationChecklistIcon /> },
          { name: "Check List", icon: <ChecklistIcon /> },
        ]}
        data={data}
        filterKey="name"
        renderContent={renderContent}
        index={0}
      />
    </>
  );
};

export default KycKybTab;
