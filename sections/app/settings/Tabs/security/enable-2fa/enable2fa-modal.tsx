"use client";
import { Box, TextField, Divider, useMediaQuery } from "@mui/material";
import {
  CustomModal,
  CustomTypography,
  WarningIcon,
  CustomQRCode,
} from "@root/components";
import React, { useState } from "react";

interface Enable2FAModalProps {
  open: boolean;
  onClose: () => void;
  onEnable: (code: string) => void;
  qrCodeValue?: string;
  qrCodeImage?: string;
}

function Enable2FAModal({
  open,
  onClose,
  onEnable,
  qrCodeValue = "",
  qrCodeImage = "",
}: Enable2FAModalProps) {
  const isMobile = useMediaQuery("(max-width: 600px)");
  const [verificationCode, setVerificationCode] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  const handleClose = () => {
    setVerificationCode(["", "", "", "", "", ""]);
    onClose();
  };

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(
        `verification-code-${index + 1}`
      );
      nextInput?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (e.key === "Backspace" && !verificationCode[index] && index > 0) {
      const prevInput = document.getElementById(
        `verification-code-${index - 1}`
      );
      prevInput?.focus();
    }
  };

  const handleEnable = () => {
    const code = verificationCode.join("");
    if (code.length === 6) {
      onEnable(code);
      handleClose();
    }
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Two-Factor Authentication (2FA)"
      maxWidth="sm"
      acceptText="Enable 2FA"
      rejectText="Cancel"
      onAccept={handleEnable}
      onReject={handleClose}
      acceptButtonProps={{ color: "primary" }}
    >
      <Box sx={{ p: 2 }}>
        <Box
          sx={{
            p: 2,
            mb: 3,
            borderRadius: "8px",
            bgcolor: "warning.100",
            border: "1px solid warning.500",
            borderColor: "warning.500",
            display: "flex",
            gap: 1.5,
            alignItems: "flex-start",
          }}
        >
          <WarningIcon iconColor="warning.500" width="24px" height="24px" />
          <Box>
            <CustomTypography
              variant="textMdMedium"
              customStyles={{ fontWeight: 600, mb: 0.5 }}
            >
              Status:{" "}
              <Box component="span" sx={{ color: "warning.500" }}>
                Not Protected
              </Box>
            </CustomTypography>
            <CustomTypography
              variant="textSm"
              customStyles={{ color: "text.secondary" }}
            >
              Complete the setup to enable two-factor authentication
            </CustomTypography>
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Box textAlign="center">
            <CustomTypography
              variant="textLgMedium"
              customStyles={{ fontWeight: 600, mb: 1 }}
            >
              Scan QR Code
            </CustomTypography>
            <CustomTypography
              variant="textSm"
              customStyles={{ color: "text.secondary", mb: 2 }}
            >
              Open your authenticator app and scan the QR code.
            </CustomTypography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {qrCodeImage ? (
              // Display base64 image directly
              <Box
                component="img"
                src={qrCodeImage}
                alt="2FA QR Code"
                sx={{
                  width: isMobile ? "100%" : 200,
                  height: isMobile ? "100%" : 200,
                  maxWidth: 200,
                  maxHeight: 200,
                  objectFit: "contain",
                  border: "1px solid",
                  borderColor: "grayscale.300",
                  borderRadius: 1,
                  p: 2,
                }}
              />
            ) : qrCodeValue ? (
              // Generate QR code from otpauthurl
              <CustomQRCode
                qrCodeValue={qrCodeValue}
                width={isMobile ? "100%" : 200}
              />
            ) : (
              <Box
                sx={{
                  width: isMobile ? "100%" : 200,
                  height: isMobile ? "100%" : 200,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  border: "1px solid",
                  borderColor: "grayscale.300",
                  borderRadius: 1,
                  p: 2,
                }}
              >
                <CustomTypography
                  variant="textSm"
                  customStyles={{ color: "text.secondary" }}
                >
                  Loading QR code...
                </CustomTypography>
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ position: "relative", my: 3, textAlign: "center" }}>
          <Divider sx={{ borderColor: "grayscale.300" }} />
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              bgcolor: "background.paper",
              px: 2,
            }}
          >
            <CustomTypography
              variant="body2"
              customStyles={{ color: "text.secondary" }}
            >
              Then
            </CustomTypography>
          </Box>
        </Box>

        <Box>
          <Box textAlign="center">
            <CustomTypography
              variant="textLgMedium"
              customStyles={{ fontWeight: 600, mb: 1 }}
            >
              Enter Verification Code
            </CustomTypography>
            <CustomTypography
              variant="textSm"
              customStyles={{ color: "text.secondary", mb: 2 }}
            >
              Enter the 6-digit code from your authenticator app
            </CustomTypography>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: 1.5,
              justifyContent: { xs: "flex-start", sm: "center" },
              mb: 3,
              overflowX: "auto",
              overflowY: "hidden",
              width: "100%",
              p: 1,
              "&::-webkit-scrollbar": {
                height: "6px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "grayscale.100",
                borderRadius: "10px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "grayscale.400",
                borderRadius: "10px",
                "&:hover": {
                  backgroundColor: "grayscale.500",
                },
              },
              msOverflowStyle: "none",
              scrollbarWidth: "thin",
              scrollbarColor: "grayscale.400 grayscale.100",
            }}
          >
            {verificationCode.map((digit, index) => (
              <TextField
                key={index}
                id={`verification-code-${index}`}
                value={digit}
                onChange={(e) => handleCodeChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                inputProps={{
                  maxLength: 1,
                  style: {
                    textAlign: "center",
                    fontSize: "20px",
                    fontWeight: 600,
                    padding: "12px",
                  },
                }}
                sx={{
                  width: "56px",
                  minWidth: "56px",
                  flexShrink: 0,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    "& fieldset": {
                      borderColor: "grayscale.300",
                    },
                    "&:hover fieldset": {
                      borderColor: "grayscale.400",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "primary.main",
                    },
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </CustomModal>
  );
}

export default Enable2FAModal;
