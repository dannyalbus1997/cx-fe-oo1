"use client";

import { Button } from "@mui/material";
import React, { useState, useCallback } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@root/store";
import {
  useLazyGetSumSubVerificationProfileQuery,
} from "@root/services/profile-api";
import toast from "react-hot-toast";
import SumsubVerificationModal from "@sections/app/settings/Tabs/profile/sumsub-verification-modal";

function KycKybVerification() {
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [verificationAccessToken, setVerificationAccessToken] = useState<string | null>(null);
  
  // Get userId from auth store
  const userId = useSelector((state: RootState) => state.auth.user?.id);
  
  // API hooks
  const [getSumSubAccessToken] = useLazyGetSumSubVerificationProfileQuery();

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
    // Optionally show success message
    toast.success("Verification step completed");
  }, []);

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
  }, []);

  return (
    <>
      <Button
        variant="contained"
        color="primary"
        size="medium"
        onClick={handleStartVerification}
        sx={{
          borderRadius: 2,
          textTransform: "none",
          fontWeight: 600,
          px: 3,
          py: 1.25,
          minWidth: 400,
        }}
      >
        Start Verification
      </Button>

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

export default KycKybVerification;
