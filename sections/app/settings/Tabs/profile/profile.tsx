"use client";

import { Box, Card, CardContent, Typography } from "@mui/material";
import { CustomTypography, IsFetching } from "@root/components";
import {
  CidIcon,
  ErrorIcon,
  FullNameIcon,
  SettingAddressIcon,
  SettingCompanyIcon,
  SettingEmailIcon,
  SettingPhoneIcon,
  SettingTrueStarCircleIcon,
} from "@root/components/icons";
import { useMemo } from "react";
import DocumentsList from "./documents-list/documents-list";
import { ProfileEdit } from "./profile-edit";
import { ProfileView } from "./profile-view";
import { useProfileView } from "./profile-view/use-profile-view";
import { verificationConfig } from "./profile-data";
import { ProfileImageSection } from "./profile-image-section";
import { useProfile } from "./use-profile";
import SumsubVerificationModal from "./sumsub-verification-modal";

export default function ProfileTab() {
  const {
    profile,
    isViewMode,
    isUploadingImage,
    isLoadingProfile,
    isUpdatingProfile,
    isVerificationModalOpen,
    verificationAccessToken,
    actions: {
      startEdit,
      cancelEdit,
      saveProfile,
      updateProfileImage,
      handleStartVerification,
      handleRestartVerification,
      handleGetNewToken,
      handleVerificationStepCompleted,
      handleVerificationError,
      handleCloseVerificationModal,
    },
  } = useProfile();
  const {
    profileFields: profileViewFields,
    verificationStatus: profileViewVerificationConfig,
  } = useProfileView(profile);

  const profileEditFields = useMemo(() => {
    return [
      {
        label: "CID",
        name: "cid" as const,
        disabled: true,
        icon: <CidIcon iconColor="primary.800" width="20px" height="20px" />,
      },
      {
        label: "Full Name",
        name: "fullName" as const,
        icon: (
          <FullNameIcon iconColor="primary.800" width="20px" height="20px" />
        ),
      },
      {
        label: "Email",
        name: "email" as const,
        disabled: true,
        icon: (
          <SettingEmailIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
      },
      {
        label: "Phone",
        name: "phone" as const,
        icon: (
          <SettingPhoneIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
      },
      {
        label: "Company Name",
        name: "company.name" as const,
        icon: (
          <SettingCompanyIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
      },
      {
        label: "Address",
        name: "company.address" as const,
        icon: (
          <SettingAddressIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
      },
      {
        label: "Compliance Status",
        name: "company.complianceStatus" as const,
        disabled: true,
        icon: (
          <SettingTrueStarCircleIcon
            iconColor="primary.800"
            width="20px"
            height="20px"
          />
        ),
      },
    ];
  }, []);

  const profileEditVerificationConfig = useMemo(() => {
    return verificationConfig[profile.verificationStatus];
  }, [profile.verificationStatus]);

  const currentVerificationConfig =
    verificationConfig[profile.verificationStatus];

  // Determine which verification handler to use based on status
  // If status is not approved, allow reset/restart verification
  const getVerificationHandler = () => {
    if (profile.verificationStatus === "Approved") {
      return undefined; // No action for approved status
    }

    if (
      profile.verificationStatus === "Not Started" ||
      profile.verificationStatus === "Documents Required" ||
      profile.verificationStatus === "Action Required"
    ) {
      return handleStartVerification;
    } else if (
      profile.verificationStatus === "Reverification Required" ||
      profile.verificationStatus === "Under Review"
    ) {
      return handleRestartVerification;
    }
    return undefined;
  };

  const verificationHandler = getVerificationHandler();

  return (
    <>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Box>
          <Typography variant="xsMedium" sx={{ fontWeight: 700 }}>
            Profile Information
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your personal details and keep your profile up to date.
          </Typography>
        </Box>
      </Box>
      {isLoadingProfile ? (
        <IsFetching isFetching={isLoadingProfile} />
      ) : (
        <>
          <Card>
            <CardContent>
              <ProfileImageSection
                imageUrl={profile.profileImage}
                onChange={updateProfileImage}
                inputId={
                  isViewMode
                    ? "upload-profile-image-view"
                    : "upload-profile-image-edit"
                }
                isLoading={isUploadingImage}
              />

              {isViewMode ? (
                <ProfileView
                  data={profile}
                  onEdit={startEdit}
                  profileFields={profileViewFields}
                  verificationConfig={profileViewVerificationConfig}
                  onVerificationClick={verificationHandler}
                  isLoadingProfile={isLoadingProfile}
                />
              ) : (
                <ProfileEdit
                  initialData={profile}
                  onCancel={cancelEdit}
                  onSave={saveProfile}
                  profileFields={profileEditFields}
                  verificationConfig={profileEditVerificationConfig}
                  onVerificationClick={verificationHandler}
                  isLoading={isUpdatingProfile}
                />
              )}
              {"Documents Required".includes(
                currentVerificationConfig?.chipLabel
              ) && (
                <Box
                  sx={{
                    mt: 1,
                    p: 2,
                    borderRadius: "8px",
                    bgcolor: "#FEE2E2",
                    borderColor: "#FECACA",
                    border: "1px solid #FECACA",
                    display: "flex",
                    gap: 2,
                  }}
                >
                  <ErrorIcon
                    iconColor="error.main"
                    width="24px"
                    height="24px"
                  />
                  <Box>
                    <CustomTypography
                      variant="body1"
                      customStyles={{ fontWeight: 600 }}
                    >
                      Documents Required
                    </CustomTypography>
                    <CustomTypography
                      variant="body2"
                      customStyles={{ color: "text.secondary" }}
                    >
                      {profile.documentRequestReason ?? "Admin required documents detail will be shown here."}
                    </CustomTypography>
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>

          {profile.sumsubVerificationStatus === "document_requested" && (
            <Box sx={{ mt: 4 }}>
              <DocumentsList />
            </Box>
          )}
        </>
      )}

      {/* Sumsub Verification Modal */}
      <SumsubVerificationModal
        open={isVerificationModalOpen}
        onClose={handleCloseVerificationModal}
        accessToken={verificationAccessToken}
        onGetNewToken={handleGetNewToken}
        onStepCompleted={handleVerificationStepCompleted}
        onError={handleVerificationError}
      />
    </>
  );
}
