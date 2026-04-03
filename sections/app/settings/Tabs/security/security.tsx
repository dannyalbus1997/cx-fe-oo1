"use client";
import { Box } from "@mui/material";
import {
  BoxLayout,
  CommonCard,
  CustomTypography,
  Button,
  WarningIcon,
} from "@root/components";
import CheckCircleOutlinedIcon from "@root/components/icons/CheckCircleOutlined";
import { securityImage } from "@root/images";
import Image from "next/image";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "@root/store";
import {
  useGenerate2FAMutation,
  useEnable2FAMutation,
  useDisable2FAMutation,
} from "@root/services/app/settings/security/security-api";
import ChangePassword from "./change-password/change-password";
import Enable2FAModal from "./enable-2fa/enable2fa-modal";
import Disable2FAModal from "./disable-2fa/disable2fa-modal";

function Security() {
  const { auth: { user } } = useSelector(
    (state: { auth: any }) => state,
  );
  const is2FAEnabled = user?.isTwoFactorEnabled ?? false;
  console.log(user);
  console.log(is2FAEnabled);
  const [open2FAModal, setOpen2FAModal] = useState(false);
  const [openDisable2FAModal, setOpenDisable2FAModal] = useState(false);
  const [qrCodeData, setQrCodeData] = useState<string>("");
  const [qrCodeImage, setQrCodeImage] = useState<string>("");
  const [isGeneratingQR, setIsGeneratingQR] = useState(false);

  const [generate2FA] = useGenerate2FAMutation();
  const [enable2FA] = useEnable2FAMutation();
  const [disable2FA] = useDisable2FAMutation();

  const handleOpen2FAModal = async () => {
    setIsGeneratingQR(true);
    try {
      const response = await generate2FA().unwrap();
      if (response?.data?.otpauthurl) {
        // Use otpauthurl for QR code generation
        setQrCodeData(response.data.otpauthurl);
        setQrCodeImage("");
        setOpen2FAModal(true);
      } else if (response?.data?.qrCode) {
        // If only base64 image is available, display it directly
        setQrCodeData("");
        setQrCodeImage(response.data.qrCode);
        setOpen2FAModal(true);
      } else {
        toast.error("Failed to generate QR code data");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to generate 2FA QR code");
    } finally {
      setIsGeneratingQR(false);
    }
  };

  const handleClose2FAModal = () => {
    setOpen2FAModal(false);
    setQrCodeData("");
    setQrCodeImage("");
  };

  const handleOpenDisable2FAModal = () => {
    setOpenDisable2FAModal(true);
  };

  const handleCloseDisable2FAModal = () => {
    setOpenDisable2FAModal(false);
  };

  const handleEnable2FA = async (code: string) => {
    try {
      const response = await enable2FA({ token: code }).unwrap();
      toast.success(response?.message || "2FA enabled successfully");
      setOpen2FAModal(false);
      setQrCodeData("");
      setQrCodeImage("");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to enable 2FA");
    }
  };

  const handleDisable2FA = async (code: string) => {
    // Note: API doesn't require token according to API docs, but modal interface requires code parameter
    
    try {
      const response = await disable2FA({ token: code }).unwrap();
      toast.success(response?.message || "2FA disabled successfully");
      setOpenDisable2FAModal(false);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to disable 2FA");
    }
  };

  return (
    <BoxLayout>
      <Box sx={{ mb: "24px" }}>
        <CustomTypography variant="xsBold" sx={{ mb: 1 }}>
          Security Settings
        </CustomTypography>
        <CustomTypography variant="textMd">
          Manage your account security and authentication methods
        </CustomTypography>

        <CommonCard customStyles={{ p: "16px", mb: "16px" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Image
              src={securityImage.src}
              alt="Security Settings"
              width={48}
              height={48}
            />
            <CustomTypography variant="textSmMedium" color="grayscale.900">
              Two-Factor Authentication (2FA)
            </CustomTypography>
          </Box>
          {!is2FAEnabled ? (
            <Box
              sx={{
                my: 1,
                p: 2,
                borderRadius: "8px",
                bgcolor: "warning.100",
                borderColor: "warning.500",
                border: "1px solid warning.500",
                display: "flex",
                gap: 2,
              }}
            >
              <WarningIcon iconColor="warning.500" width="24px" height="24px" />
              <Box>
                <CustomTypography
                  variant="body1"
                  customStyles={{ fontWeight: 600 }}
                >
                  2FA is currently disabled. Enable it to secure your account.
                </CustomTypography>
                <CustomTypography
                  variant="body2"
                  customStyles={{ color: "text.secondary" }}
                >
                  Two-factor authentication adds an extra layer of security to
                  your account.
                </CustomTypography>
              </Box>
            </Box>
          ) : (
            <Box
              sx={{
                my: 1,
                p: 2,
                borderRadius: "8px",
                bgcolor: "success.100",
                borderColor: "success.main",
                border: "1px solid success.main",
                display: "flex",
                gap: 2,
              }}
            >
              <CheckCircleOutlinedIcon />
              <Box>
                <CustomTypography
                  variant="body1"
                  customStyles={{ fontWeight: 600 }}
                >
                  2FA is currently enabled and protecting your account.
                </CustomTypography>
                <CustomTypography
                  variant="body2"
                  customStyles={{ color: "text.secondary" }}
                >
                  Two-factor authentication adds an extra layer of security to
                  your account.
                </CustomTypography>
              </Box>
            </Box>
          )}

          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            {!is2FAEnabled ? (
              <Button 
                variant="contained" 
                color="primary" 
                onClick={handleOpen2FAModal}
                disabled={isGeneratingQR}
              >
                {isGeneratingQR ? "Generating..." : "Enable 2FA"}
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleOpenDisable2FAModal}
                sx={{
                  backgroundColor: "error.main",
                  "&:hover": {
                    backgroundColor: "error.main",
                  },
                }}
              >
                Disable 2FA
              </Button>
            )}
          </Box>
        </CommonCard>

        <ChangePassword />
      </Box>

     
      <Enable2FAModal
        open={open2FAModal}
        onClose={handleClose2FAModal}
        onEnable={handleEnable2FA}
        qrCodeValue={qrCodeData}
        qrCodeImage={qrCodeImage}
      />

      <Disable2FAModal
        open={openDisable2FAModal}
        onClose={handleCloseDisable2FAModal}
        onDisable={handleDisable2FA}
      />
    </BoxLayout>
  );
}
export default Security;
