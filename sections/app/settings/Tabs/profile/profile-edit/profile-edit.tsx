"use client";

import React from "react";
import { Avatar, Box, Card, CardContent, Grid2, Tooltip } from "@mui/material";
import {
  Button,
  ChipStatus,
  CustomTypography,
  FormProvider,
  RHFTextField,
} from "@root/components";
import {
  SettingTrueCircleIcon,
  SettingTrueStarCircleIcon,
} from "@root/components/icons";
import { useProfileEdit } from "./use-profile-edit";
import type { ProfileEditProps } from "./profile-edit-data";
import { toolTipIcon } from "@root/assets/common";
import Image from "next/image";

export const ProfileEdit: React.FC<ProfileEditProps> = ({
  initialData,
  onCancel,
  onSave,
  profileFields,
  verificationConfig: verificationConfigProps,
  onVerificationClick,
  isLoading = false,
}) => {
  const { methods, handleSubmit, onSubmit } =
    useProfileEdit({ initialData, onSave });

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Card>
        <CardContent>
          <Grid2 container spacing={2}>
            <Grid2 size={{ xs: 12, md: 10.5 }}>
              <Grid2 container spacing={1}>
                {profileFields.map((field) => (
                  <Grid2 size={{ xs: 12, md: 6 }} key={field.label}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        mb: 3,
                      }}
                    >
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
                      <Box
                        sx={{
                          flex: 1,
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <CustomTypography
                          variant="body2"
                          customStyles={{ color: "text.secondary", mb: 0.5 }}
                        >
                          {field.label}
                        </CustomTypography>
                        <RHFTextField
                          name={field.name}
                          disabled={field.disabled}
                          size="small"
                          sx={{
                            mt: 0.5,
                            "& .MuiInputBase-root": {
                              bgcolor: "grayscale.50",
                              borderRadius: "8px",
                            },
                          }}
                        />
                      </Box>
                    </Box>
                  </Grid2>
                ))}

                {/* Status (read-only chip) */}
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      mb: 3,
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 40,
                        height: 40,
                        bgcolor: "primary.100",
                        borderRadius: "50%",
                      }}
                    >
                      <SettingTrueCircleIcon
                        iconColor="primary.800"
                        width="20px"
                        height="20px"
                      />
                    </Avatar>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        flexDirection: "column",
                      }}
                    >
                      <CustomTypography
                        variant="body2"
                        customStyles={{ color: "text.secondary", mb: 0.5 }}
                      >
                        Status
                      </CustomTypography>
                      <ChipStatus
                        label={methods.watch("status")}
                        type="success"
                        variant="filled"
                        size="small"
                        shape="pill"
                      />
                    </Box>
                  </Box>
                </Grid2>

                {/* Verification Status chip (read-only) */}
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      mb: 3,
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 40,
                        height: 40,
                        bgcolor: "primary.100",
                        borderRadius: "50%",
                      }}
                    >
                      <SettingTrueStarCircleIcon
                        iconColor="primary.800"
                        width="20px"
                        height="20px"
                      />
                    </Avatar>
                    <Box
                      sx={{ flex: 1, display: "flex", flexDirection: "column" }}
                    >
                      <CustomTypography
                        variant="body2"
                        customStyles={{ color: "text.secondary", mb: 0.5 }}
                      >
                        Verification Status
                      </CustomTypography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          flexWrap: "wrap",
                        }}
                      >
                        <ChipStatus
                          label={verificationConfigProps.chipLabel}
                          type={verificationConfigProps.chipType}
                          variant="filled"
                          size="small"
                          shape="pill"
                        />
                        {initialData.reason && (
                          <Tooltip arrow placement="top" title={initialData.reason.note}>
                            <Image src={toolTipIcon.src} alt="verification tooltip" width={16} height={16} />
                          </Tooltip>
                        )}
                        {verificationConfigProps.showButton && (
                          <Button
                            variant="contained"
                            size="small"
                            color={verificationConfigProps.buttonType}
                            startIcon={verificationConfigProps.buttonIcon}
                            onClick={onVerificationClick}
                            disabled={verificationConfigProps.disabled}
                          >
                            {verificationConfigProps.buttonText}
                          </Button>
                        )}
                      </Box>
                    </Box>
                  </Box>
                </Grid2>
              </Grid2>
            </Grid2>
          </Grid2>
        </CardContent>
      </Card>

      {/* Bottom actions: Cancel / Save Changes */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          mt: 3,
        }}
      >
        <Button variant="outlined" color="inherit" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSubmit(onSubmit)} loading={isLoading} disabled={isLoading}>
          Save Changes
        </Button>
      </Box>
    </FormProvider>
  );
};
