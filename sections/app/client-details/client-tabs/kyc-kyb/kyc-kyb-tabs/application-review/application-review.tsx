"use client";

import React from "react";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { StackLayout, DropdownButton, IsFetching } from "@root/components";
import { useApplicationReview } from "./hooks/use-application-review";
import { downloadOptions } from "./data/application-review.data";
import { useApplicationDetails } from "./hooks/use-application-details";
import { StatusSection } from "./status-section";
import ApplicationTabs from "./tabs";
import UnifiedModal from "./modals/unified-modal";
import VerificationHistoryModal from "./modals/verification-history-modal";
import { mapSumsubStatusToVerificationStatus } from "@root/sections/app/settings/Tabs/profile/profile-data";

type ChipColor = "default" | "success" | "warning" | "error" | "info" | "inherit";

type InfoCardData = {
  id: number;
  title: string;
  value: string;
  chipColor?: ChipColor;
  showChip?: boolean;
  showLinkIcon?: boolean;
  showEditIcon?: boolean;
  onEdit: () => void;
  backgroundColor?: string;
  textColor?: string;
  showInfoIcon?: boolean;
};

const ApplicationReviewTab = () => {
  const {
    modalType,
    isModalOpen,
    modalConfig,
    isModalSubmitLoading,
    isVerificationHistoryModalOpen,
    handleDownload,
    handleGetSumsubData,
    isGetSumsubDataLoading,
    handleEdit,
    handleCloseModal,
    handleCloseVerificationHistoryModal,
    companyDetails,
    isCompanyDetailsLoading,
    isCompanyDetailsFetching,
    sumsubData,
    sumsubRunKey,
  } = useApplicationReview();

  const {
    primaryContactMethods,
    companyInformationMethods,
    handlePrimaryContactSubmit,
    handleCompanyInformationSubmit,
    handlePrimaryContactCancel,
    handleCompanyInformationCancel,
    isPrimaryContactEditMode,
    isCompanyInformationEditMode,
    isPrimaryContactSubmitLoading,
    handlePrimaryContactEdit,
    handleCompanyInformationEdit,
  } = useApplicationDetails(sumsubData, sumsubRunKey);

  // InfoCard configurations array
  const toStr = (v: unknown) => (v === null || v === undefined || v === "" ? "-" : String(v));

  const applicationTypeChipColor: ChipColor =
    companyDetails?.data?.primaryUser?.sumsubReviewResult === "High"
      ? "error"
      : companyDetails?.data?.primaryUser?.sumsubReviewResult === "Low"
        ? "success"
        : "default";

  const infoCardsData: InfoCardData[] = [
    {
      id: 1,
      title: "Application Status",
      value: toStr(companyDetails?.data?.status),
      onEdit: () => handleEdit("Application Status"),
      backgroundColor: "warning.100",
      textColor: "warning.600",
    },
    {
      id: 2,
      title: "Compliance Person",
      value: companyDetails?.data?.complianceUser?.firstName && companyDetails?.data?.complianceUser?.lastName
        ? toStr(companyDetails.data.complianceUser.firstName + " " + companyDetails.data.complianceUser.lastName)
        : "Compliance Admin",
      onEdit: () => handleEdit("Compliance Person"),
      backgroundColor: "secondary.50",
      textColor: "secondary.main",
    },
    {
      id: 3,
      title: "Compliance Status",
      value: toStr(companyDetails?.data?.complianceStatus),
      chipColor: "success",
      onEdit: () => handleEdit("Compliance Status"),
      backgroundColor: "success.100",
      textColor: "success.600",
    },
    {
      id: 4,
      title: "Risk Type",
      value: toStr(companyDetails?.data?.riskType),
      chipColor: applicationTypeChipColor,
      onEdit: () => handleEdit("Application Type"),
      backgroundColor: "error.100",
      textColor: "error.600",
      showEditIcon: false,
      showInfoIcon: true,
    },
    {
      id: 7,
      title: "Sumsub ID",
      value: toStr(companyDetails?.data?.primaryUser?.sumsubApplicantId),
      showChip: false,
      showEditIcon: false,
      showLinkIcon: true,
      onEdit: () => handleEdit("Sumsub ID"),
    },
    {
      id: 8,
      title: "Sumsub Status",
      value: toStr(
        mapSumsubStatusToVerificationStatus(
          companyDetails?.data?.primaryUser?.sumsubVerificationStatus
        )
      ),
      chipColor: "info",
      showEditIcon:
        companyDetails?.data?.primaryUser?.sumsubVerificationStatus?.toLowerCase() !==
        "approved",
      onEdit: () => handleEdit("Sumsub Status"),
      backgroundColor: "info.100",
      textColor: "info.600",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        height: "100%",
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="xsBold" color="primary.light" sx={{ mb: 0.5 }}>
            Application Review
          </Typography>
          <br />
          <Typography variant="textMd" color="grayscale.500">
            Review the applicant's verified details and compliance status before
            moving to the next stage.
          </Typography>
        </Box>
        <StackLayout direction="row" spacing={1.5}>
          <DropdownButton
            dropdownName="Download"
            dropdownOptions={downloadOptions}
            onMenuItemClick={(e: any) => {
              const option = downloadOptions.find(
                (opt) => opt.id === e.currentTarget.dataset.id
              );
              if (option) {
                // Map option ID to format: '1' -> 'pdf', '2' -> 'excel', '3' -> 'csv'
                const formatMap: Record<string, 'pdf' | 'excel' | 'csv'> = {
                  '1': 'pdf',
                  '2': 'excel',
                  '3': 'csv',
                };
                const format = formatMap[option.id];
                if (format) {
                  handleDownload(format);
                }
              }
            }}
            btnVariant="outlined"
            // variant="commonWhite"
            size="small"
            sx={{ fontWeight: 400 }}
          />
          <Button
            variant="contained"
            size="small"
            onClick={handleGetSumsubData}
            startIcon={isGetSumsubDataLoading ? <CircularProgress size={18} color="inherit" /> : null}
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 400,
            }}
          >
            {isGetSumsubDataLoading ? "Loading..." : "Get Sumsub Data"}
          </Button>
        </StackLayout>
      </Box>

      {/* Status Section */}
      {isCompanyDetailsLoading || isCompanyDetailsFetching ? (
       <IsFetching isFetching={isCompanyDetailsLoading || isCompanyDetailsFetching} />
      ) : (
      <StatusSection
        infoCardsData={infoCardsData}
        lastUpdated={companyDetails?.data?.updatedAt ? new Date(companyDetails?.data?.updatedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : "---"}
        approvalDate={companyDetails?.data?.approvedAt ? new Date(companyDetails?.data?.approvedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : "---"}
      />
      )}

      {/* Unified Modal */}
      {modalConfig && (
        <UnifiedModal
          open={isModalOpen}
          onClose={handleCloseModal}
          modalType={modalType ?? ""}
          modalConfig={modalConfig}
          isLoading={isModalSubmitLoading}
          onAccept={modalConfig.handleSubmit(modalConfig.onSubmit as any) as any}
        />
      )}

      {/* Verification History Modal */}
      <VerificationHistoryModal
        open={isVerificationHistoryModalOpen}
        onClose={handleCloseVerificationHistoryModal}
      />

      {/* Tabs Section */}
      <ApplicationTabs
        applicantId={companyDetails?.data?.primaryUser?.sumsubApplicantId}
        primaryContactMethods={primaryContactMethods}
        isPrimaryContactEditMode={isPrimaryContactEditMode}
        isPrimaryContactSubmitLoading={isPrimaryContactSubmitLoading}
        handlePrimaryContactEdit={handlePrimaryContactEdit}
        handlePrimaryContactCancel={handlePrimaryContactCancel}
        handlePrimaryContactSubmit={handlePrimaryContactSubmit}
        companyInformationMethods={companyInformationMethods}
        isCompanyInformationEditMode={isCompanyInformationEditMode}
        handleCompanyInformationEdit={handleCompanyInformationEdit}
        handleCompanyInformationCancel={handleCompanyInformationCancel}
        handleCompanyInformationSubmit={handleCompanyInformationSubmit}
        sumsubStatus={companyDetails?.data?.primaryUser?.sumsubVerificationStatus}
      />
    </Box>
  );
};

export default ApplicationReviewTab;
