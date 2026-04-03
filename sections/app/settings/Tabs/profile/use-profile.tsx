import { useState, useCallback, useEffect } from "react";
import type { ProfileData } from "./profile-data";
import { INITIAL_PROFILE, mapSumsubStatusToVerificationStatus } from "./profile-data";
import {
  useUploadProfileImageMutation,
  useGetUserProfileQuery,
  useUpdateUserProfileMutation,
  useLazyGetSumSubVerificationProfileQuery,
} from "@root/services/profile-api";
import { GLOBAL_BASE_IMAGE_URL } from "@root/utils/config/env";
import { config } from "@root/config";
import { useSelector } from "@root/store";
import type { RootState } from "@root/store";
import toast from "react-hot-toast";

export type ProfileMode = "view" | "edit";

export function useProfile(initialData: ProfileData = INITIAL_PROFILE) {
  const [mode, setMode] = useState<ProfileMode>("view");
  const [profile, setProfile] = useState<ProfileData>(initialData);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [verificationAccessToken, setVerificationAccessToken] = useState<string | null>(null);

  // Get userId from auth store
  const userId = useSelector((state: RootState) => state.auth.user?.id);

  // API hooks
  const [uploadProfileImage, { isLoading: isUploadingImage }] = useUploadProfileImageMutation();
  const [updateUserProfile, { isLoading: isUpdatingProfile }] = useUpdateUserProfileMutation();
  const [getSumSubAccessToken, { isLoading: isGettingAccessToken }] = useLazyGetSumSubVerificationProfileQuery();
  // const [restartVerification, { isLoading: isRestartingVerification }] = usePostSumSubVerificationProfileMutation();

  // Fetch user profile
  const {
    data: userProfileData,
    isLoading: isLoadingProfile,
    isSuccess: isProfileLoaded,
    refetch: refetchProfile,
  } = useGetUserProfileQuery(userId || "", { skip: !userId });

  // Map API response to ProfileData format and load profile
  useEffect(() => {
    if (userProfileData && isProfileLoaded) {
      const user = userProfileData;

      // Construct full image URL
      let profileImageUrl = "";
      if (user.profileImageUrl) {
        profileImageUrl = user.profileImageUrl;
        // If it's not already a full URL, construct the full URL
        if (!profileImageUrl.startsWith("http://") && !profileImageUrl.startsWith("https://")) {
          // Use GLOBAL_BASE_IMAGE_URL if available, otherwise use BASE_FE_URL as fallback
          const baseUrl = (GLOBAL_BASE_IMAGE_URL || config.BASE_FE_URL || "").replace(/\/$/, "");
          const imagePath = profileImageUrl.replace(/^\//, "");
          if (baseUrl) {
            profileImageUrl = `${baseUrl}/${imagePath}`;
          }
        }
      }

      // Map company information (company object may exist in API response even if not in type)
      const userWithCompany = user as any;
      const companyName = userWithCompany.company?.name || "";
      const companyAddress = userWithCompany.company?.address || "";
      const companyComplianceStatus = userWithCompany.company?.complianceStatus || "";

      // Map status
      const status = user.isActive ? "Active" : "Inactive";

      // Map backend verification status to frontend display status
      const verificationStatus = mapSumsubStatusToVerificationStatus(
        user.sumsubVerificationStatus
      );

      const userAny = user as any;
      const documentRequestReason: string | null =
        userAny?.reason?.documentRequestReason ??
        userAny?.documentRequestReason ??
        null;

      const reasonData = userAny?.reason ? {
        note: userAny.reason.note || ""
      } : null;

      // Construct full name from firstName and lastName (same as before)
      const fullName = [user.firstName, user.middleName, user.lastName]
        .filter(Boolean)
        .join(" ")
        .trim();

      setProfile({
        cid: user.id?.substring(0, 5).toUpperCase() || "N/A",
        fullName: fullName || "N/A",
        email: user.email || "",
        phone: (user as any).phone || user.phoneNumber || null,
        company: {
          name: companyName,
          address: companyAddress,
          complianceStatus: companyComplianceStatus,
        },
        status: status,
        profileImage: profileImageUrl,
        verificationStatus: verificationStatus,
        sumsubVerificationStatus: user.sumsubVerificationStatus,
        documentRequestReason,
        reason: reasonData,
      });
    }
  }, [userProfileData, isProfileLoaded]);

  const startEdit = useCallback(() => {
    setMode("edit");
  }, []);

  const cancelEdit = useCallback(() => {
    setMode("view");
  }, []);

  const saveProfile = useCallback(async (updated: ProfileData) => {
    if (!userId) {
      toast.error("User ID not found");
      return;
    }

    try {
      // Split full name into firstName and lastName for PATCH payload
      const nameParts = updated.fullName.trim().split(/\s+/);
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";

      // Prepare update payload matching PATCH API format
      const updateData: any = {
        firstName: firstName,
        lastName: lastName,
        email: updated.email,
        phone: updated.phone || null,
        company: {
          name: updated.company.name,
          address: updated.company.address,
        },
      };

      // Update profile via API
      await updateUserProfile({
        id: userId,
        data: updateData
      }).unwrap();

      // Update local state - preserve non-editable fields
      setProfile((prev) => ({
        ...prev,
        fullName: updated.fullName,
        email: updated.email,
        phone: updated.phone || null,
        company: {
          name: updated.company.name,
          address: updated.company.address,
          complianceStatus: updated.company.complianceStatus,
        },
        // Preserve: cid, status, profileImage, verificationStatus
      }));

      // Refetch profile to ensure we have the latest data from server
      refetchProfile();

      setMode("view");
      toast.success("Profile updated successfully");
    } catch (error: any) {
      toast.error(
        error?.data?.message ?? error?.message ?? "Failed to update profile"
      );
    }
  }, [userId, updateUserProfile, refetchProfile]);

  const updateProfileImage = useCallback(async (file: File) => {
    try {
      // Show preview immediately
      const previewUrl = URL.createObjectURL(file);
      setProfile((prev) => ({
        ...prev,
        profileImage: previewUrl,
      }));

      // Upload to API - API expects multipart/form-data with field name "attachment"
      const formData = new FormData();
      formData.append("attachment", file);

      const response = await uploadProfileImage(formData).unwrap();

      // Update with the actual image URL from API response
      // Handle different response structures
      let imageUrl: string | null = null;

      if (response?.profileImageUrl) {
        imageUrl = response.profileImageUrl;
      } else if (response?.data?.profileImageUrl) {
        imageUrl = response.data.profileImageUrl;
      }

      if (imageUrl) {
        // If it's not already a full URL, construct the full URL
        let finalImageUrl: string = imageUrl;
        if (!finalImageUrl.startsWith("http://") && !finalImageUrl.startsWith("https://")) {
          // Use GLOBAL_BASE_IMAGE_URL if available, otherwise use BASE_FE_URL as fallback
          const baseUrl = (GLOBAL_BASE_IMAGE_URL || config.BASE_FE_URL || "").replace(/\/$/, "");
          const imagePath = finalImageUrl.replace(/^\//, "");
          if (baseUrl) {
            finalImageUrl = `${baseUrl}/${imagePath}`;
          }
        }

        // Clean up the preview URL
        URL.revokeObjectURL(previewUrl);

        setProfile((prev) => ({
          ...prev,
          profileImage: finalImageUrl,
        }));
      }
    } catch {
      // Revert to previous image on error
      // You might want to show an error toast here
    }
  }, [uploadProfileImage]);

  // Handle start verification - GET access token and open modal
  const handleStartVerification = useCallback(async () => {
    if (!userId) {
      toast.error("User ID not found");
      return;
    }

    try {
      setIsVerificationModalOpen(true);
      const response = await getSumSubAccessToken(userId).unwrap();
      const accessToken = response?.data || response;

      if (accessToken) {
        setVerificationAccessToken(accessToken);
        toast.success("Verification access token retrieved successfully");
      } else {
        setIsVerificationModalOpen(false);
        toast.error("Failed to retrieve access token");
      }
    } catch (error: any) {
      setIsVerificationModalOpen(false);
      toast.error(
        error?.data?.message ?? error?.message ?? "Failed to get verification access token"
      );
    }
  }, [userId, getSumSubAccessToken]);

  // Handle getting new access token (for token refresh)
  const handleGetNewToken = useCallback(async (): Promise<string> => {
    if (!userId) {
      throw new Error("User ID not found");
    }

    const response = await getSumSubAccessToken(userId).unwrap();
    const accessToken = response?.data || response;

    if (!accessToken) {
      throw new Error("Failed to retrieve access token");
    }

    setVerificationAccessToken(accessToken);
    return accessToken;
  }, [userId, getSumSubAccessToken]);

  // Handle verification step completed
  const handleVerificationStepCompleted = useCallback(() => {
    // Refresh profile to get updated verification status
    refetchProfile();
    // Optionally show success message
    toast.success("Verification step completed");
  }, [refetchProfile]);

  // Handle verification error
  const handleVerificationError = useCallback((error: any) => {
    toast.error(
      error?.message ?? error?.data?.message ?? "Verification error occurred"
    );
  }, []);

  // Handle modal close
  const handleCloseVerificationModal = useCallback(() => {
    setIsVerificationModalOpen(false);
    setVerificationAccessToken(null);
    // Refresh profile to get updated verification status
    refetchProfile();
  }, [refetchProfile]);

  // Handle restart verification - POST restart verification
  const handleRestartVerification = useCallback(async () => {
    if (!userId) {
      toast.error("User ID not found");
      return;
    }

    try {
      await handleStartVerification();
      toast.success("Verification restarted successfully");
      // Optionally refresh the profile to get updated verification status
    } catch (error: any) {
      toast.error(
        error?.data?.message ?? error?.message ?? "Failed to restart verification"
      );
    }
  }, [userId, handleStartVerification]);

  return {
    mode,
    profile,
    isViewMode: mode === "view",
    isEditMode: mode === "edit",
    isUploadingImage,
    isLoadingProfile,
    isUpdatingProfile,
    isGettingAccessToken,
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
  };
}
