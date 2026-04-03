"use client";

import React, { useCallback } from "react";
import { Box, CircularProgress } from "@mui/material";
import { CustomModal } from "@root/components";
import SumsubWebSdk from "@sumsub/websdk-react";

interface SumsubVerificationModalProps {
  open: boolean;
  onClose: () => void;
  accessToken: string | null;
  onGetNewToken: () => Promise<string>;
  onStepCompleted?: (payload: any) => void;
  onError?: (error: any) => void;
}

const SumsubVerificationModal: React.FC<SumsubVerificationModalProps> = ({
  open,
  onClose,
  accessToken,
  onGetNewToken,
  onStepCompleted,
  onError,
}) => {
  // Configuration for Sumsub SDK
  const config = {
    lang: "en", // interface language
    theme: "light", // or "dark"
  };

  // Options for Sumsub SDK
  const options = {
    addViewportTag: false,
    adaptIframeHeight: true,
  };

  // Token expiration handler
  const accessTokenExpirationHandler = useCallback(async () => {
    try {
      const newToken = await onGetNewToken();
      return newToken;
    } catch (error) {
      onError?.({ message: "Failed to refresh token", error });
      throw error;
    }
  }, [onGetNewToken, onError]);

  // Message handler
  const messageHandler = useCallback(
    (type: string, payload: any) => {
      // Handle various message types
      if (type === "idCheck.onStepCompleted" || type === "idCheck.onApplicantStatus") {
        // Verification step completed or status changed
        onStepCompleted?.(payload);
      }
    },
    [onStepCompleted]
  );

  // Error handler
  const errorHandler = useCallback(
    (error: any) => {
      onError?.(error);
    },
    [onError]
  );

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Identity Verification"
      maxWidth="lg"
      hideFooter={true}
    >
      <Box
        sx={{
          minHeight: "500px",
          position: "relative",
          p: 2,
        }}
      >
        {!accessToken ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "400px",
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box
            sx={{
              minHeight: "400px",
              width: "100%",
            }}
          >
            <SumsubWebSdk
              accessToken={accessToken}
              expirationHandler={accessTokenExpirationHandler}
              config={config}
              options={options}
              onMessage={messageHandler}
              onError={errorHandler}
            />
          </Box>
        )}
      </Box>
    </CustomModal>
  );
};

export default SumsubVerificationModal;

