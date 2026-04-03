"use client";
import { Box, TextField } from "@mui/material";
import { CustomModal, CustomTypography } from "@root/components";
import React, { useState } from "react";

interface Disable2FAModalProps {
  open: boolean;
  onClose: () => void;
  onDisable: (code: string) => void;
}

function Disable2FAModal({ open, onClose, onDisable }: Disable2FAModalProps) {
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
        `disable-verification-code-${index + 1}`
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
        `disable-verification-code-${index - 1}`
      );
      prevInput?.focus();
    }
  };

  const handleDisable = () => {
    const code = verificationCode.join("");
    if (code.length === 6) {
      onDisable(code);
      handleClose();
    }
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Two-Factor Authentication (2FA)"
      maxWidth="sm"
      acceptText="Disable 2FA"
      rejectText="Cancel"
      onAccept={handleDisable}
      onReject={handleClose}
      acceptButtonProps={{
        color: "error",
        sx: {
          backgroundColor: "error.main",
          "&:hover": {
            backgroundColor: "error.main",
          },
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <CustomTypography
            variant="textSmMedium"
            customStyles={{ fontWeight: 600, mb: 1 }}
          >
            Enter Verification Code
          </CustomTypography>
          <CustomTypography
            variant="body2"
            customStyles={{ color: "text.secondary" }}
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
            pb: 1,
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
              id={`disable-verification-code-${index}`}
              value={digit}
              onChange={(e) => handleCodeChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              variant="standard"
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
                "& .MuiInput-underline:before": {
                  borderBottomColor: "grayscale.300",
                },
                "& .MuiInput-underline:hover:before": {
                  borderBottomColor: "grayscale.400",
                },
                "& .MuiInput-underline:after": {
                  borderBottomColor: "primary.main",
                },
              }}
            />
          ))}
        </Box>
      </Box>
    </CustomModal>
  );
}

export default Disable2FAModal;
