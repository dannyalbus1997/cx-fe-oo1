"use client";

import React from "react";
import { Box } from "@mui/material";
import { HorizontalTabs } from "@root/components";
import PrimaryContactTab from "./primary-contact/primary-contact-tab";
import CompanyInformationTab from "./company-information/company-information-tab";
import AssociatedPartiesTab from "./associated-parties/associated-parties-tab";

interface ApplicationTabsProps {
  // Primary Contact Props
  primaryContactMethods: any;
  isPrimaryContactEditMode: boolean;
  isPrimaryContactSubmitLoading?: boolean;
  handlePrimaryContactEdit: () => void;
  handlePrimaryContactCancel: () => void;
  handlePrimaryContactSubmit: (data: any) => void;
  sumsubStatus?: any;

  // Company Information Props
  companyInformationMethods: any;
  isCompanyInformationEditMode: boolean;
  handleCompanyInformationEdit: () => void;
  handleCompanyInformationCancel: () => void;
  handleCompanyInformationSubmit: (data: any) => void;
  applicantId?: any;
}

const ApplicationTabs: React.FC<ApplicationTabsProps> = ({
  applicantId,
  primaryContactMethods,
  isPrimaryContactEditMode,
  isPrimaryContactSubmitLoading,
  handlePrimaryContactEdit,
  handlePrimaryContactCancel,
  handlePrimaryContactSubmit,
  companyInformationMethods,
  isCompanyInformationEditMode,
  handleCompanyInformationEdit,
  handleCompanyInformationCancel,
  handleCompanyInformationSubmit,
  sumsubStatus,
}) => {
  return (
    <Box
      sx={{
        backgroundColor: "white",
        p: 1.5,
        borderRadius: "16px",
        position: "relative",
      }}
    >
      <HorizontalTabs
        tabsArray={[
          "Primary Contact",
          "Company Information",
          "Associated Parties",
        ]}
      >
        {/* Primary Contact Tab */}
        <PrimaryContactTab
          methods={primaryContactMethods}
          isEditMode={isPrimaryContactEditMode}
          isSubmitLoading={isPrimaryContactSubmitLoading}
          onEdit={handlePrimaryContactEdit}
          onCancel={handlePrimaryContactCancel}
          onSubmit={handlePrimaryContactSubmit}
        />

        {/* Company Information Tab */}
        <CompanyInformationTab
          methods={companyInformationMethods}
          isEditMode={isCompanyInformationEditMode}
          onEdit={handleCompanyInformationEdit}
          onCancel={handleCompanyInformationCancel}
          onSubmit={handleCompanyInformationSubmit}
        />

        {/* Associated Parties Tab */}
        <AssociatedPartiesTab applicantId={applicantId} sumsubStatus={sumsubStatus} />
      </HorizontalTabs>
    </Box> 
  );
};

export default ApplicationTabs;
