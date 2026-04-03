"use client";

import {
  Avatar,
  Box,
  Card,
  CardContent,
  Grid2,
  IconButton,
  Skeleton,
  Tooltip,
} from "@mui/material";
import { Button, ChipStatus, CustomTypography } from "@root/components";
import { SettingIcon } from "@root/components/icons";
import type { ProfileViewProps } from "./profile-view-data";
import { toolTipIcon } from "@root/assets/common";
import Image from "next/image";

export const ProfileView: React.FC<ProfileViewProps> = ({
  onEdit,
  profileFields,
  verificationConfig,
  onVerificationClick,
  isLoadingProfile,
}) => {
  const renderField = (field: any) => (
    <Grid2 size={{ xs: 12, md: 6 }} key={field.label}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
        <Avatar
          sx={{
            width: 40,
            height: 40,
            bgcolor: "primary.100",
            borderRadius: "50%",
          }}
        >
          {field.icon}
        </Avatar>

        <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <CustomTypography
            variant="body2"
            customStyles={{ color: "text.secondary", mb: 0.5 }}
          >
            {field.label}
          </CustomTypography>

          {field.isChip ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              <ChipStatus
                label={field.value}
                type={field.chipType}
                variant="filled"
                size="small"
                shape="pill"
              />
             {field.label === "Verification Status" && field.reason && (
                  <Tooltip arrow placement="top" title={field.reason.note}>
                    <Image src={toolTipIcon.src} alt="verification tooltip" width={16} height={16} />
                  </Tooltip>
                )}
              {verificationConfig.showButton &&
                field.label === "Verification Status" && ( 
                <Button
                    variant="contained"
                    size="small"
                    color={verificationConfig.buttonType}
                    startIcon={verificationConfig.buttonIcon}
                    onClick={onVerificationClick}
                    disabled={verificationConfig.disabled}
                  >
                    {verificationConfig.buttonText}
                  </Button>
                )}
            </Box>
          ) : (
            <CustomTypography
              variant="body1"
              customStyles={{ fontWeight: 500 }}
            >
              {isLoadingProfile ? <Skeleton width="100%" height={20} /> : field.value}
            </CustomTypography>
          )}
        </Box>
      </Box>
    </Grid2>
  );

  return (
    <>
      <Card>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "flex-start" }}>
            <Grid2 container spacing={2} sx={{ flexGrow: 1 }}>
              <Grid2 size={{ xs: 12, md: 10.5 }}>
                <Grid2 container spacing={1}>
                  {profileFields.map(renderField)}
                </Grid2>
              </Grid2>

              <Grid2
                size={{ xs: 12, md: 1.5 }}
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: { xs: "flex-end", md: "flex-end" },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    width: "100%",
                    gap: 2,
                    mb: 3,
                  }}
                >
                  <IconButton
                    size="small"
                    onClick={onEdit}
                    sx={{
                      width: 32,
                      height: 32,
                      border: "1px solid #e0e0e0",
                      borderRadius: 1,
                      "&:hover": { bgcolor: "action.hover" },
                    }}
                  >
                    <SettingIcon
                      iconColor="#7b61ff"
                      width="16px"
                      height="16px"
                    />
                  </IconButton>
                </Box>
              </Grid2>
            </Grid2>
          </Box>
        </CardContent>
      </Card>
    </>
  );
};
