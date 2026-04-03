"use client";
import { Box, InputAdornment } from "@mui/material";
import {
  CommonCard,
  CustomTypography,
  Button,
  EyeIcon,
  EyeOffIcon,
} from "@root/components";
import { FormProvider, RHFTextField } from "@root/components/rhf";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useChangePasswordMutation } from "@root/services/auth-api";
import toast from "react-hot-toast";
import Image from "next/image";
import { updatePasswordImage } from "@root/images";

// Validation schema
const changePasswordSchema = Yup.object().shape({
  currentPassword: Yup.string()
    .required("Current password is required"),
  newPassword: Yup.string()
    .required("New password is required")
    .min(8, "New password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      "New password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
    ),
  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("newPassword")], "Passwords must match"),
});

function ChangePassword() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const methods = useForm({
    resolver: yupResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = async (data: any) => {
    try {
      // Map currentPassword to oldPassword for the API
      const payload = {
        oldPassword: data.currentPassword,
        newPassword: data.newPassword,
      };

      const response = await changePassword(payload).unwrap();
      
      // Show success message
      toast.success(response?.message || "Password changed successfully");
      
      // Reset form after successful password change
      reset();
    } catch (error: any) {
      // Show error message
      toast.error(error?.data?.message || "Failed to change password. Please try again.");
    }
  };

  return (
    <CommonCard customStyles={{ p: "16px", mb: "16px" }}>
       <Box sx={{ display: "flex", alignItems: "center", gap: 1 , mb: 2 }}>
            <Image
              src={updatePasswordImage.src}
              alt="Security Settings"
              width={48}
              height={48}
            />
            <CustomTypography variant="textSmMedium" color="grayscale.900">
            Update Password
            </CustomTypography>
          </Box>

      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ display: "flex", flexDirection: "column", }}>
          <RHFTextField
            sx={{ mb: 2 }}
            size="small"
            name="currentPassword"
            label="Current Password"
            type={showCurrentPassword ? "text" : "password"}
            placeholder="Enter your current password"
            EndIcon={
              <InputAdornment position="end">
                <Box
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  sx={{ cursor: "pointer" }}
                >
                  {showCurrentPassword ? (
                    <EyeIcon sx={{ color: "text.secondary" }} />
                  ) : (
                    <EyeOffIcon sx={{ color: "text.secondary" }} />
                  )}
                </Box>
              </InputAdornment>
            }
          />

          <RHFTextField
            sx={{ mb: 2 }}
            name="newPassword"
            label="New Password"
            type={showNewPassword ? "text" : "password"}
            placeholder="Enter new password"
            size="small"
            EndIcon={
              <InputAdornment position="end">
                <Box
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  sx={{ cursor: "pointer" }}
                >
                  {showNewPassword ? (
                    <EyeIcon sx={{ color: "text.secondary" }} />
                  ) : (
                    <EyeOffIcon sx={{ color: "text.secondary" }} />
                  )}
                </Box>
              </InputAdornment>
            }
          />

          <RHFTextField
            size="small"
            name="confirmPassword"
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Re-enter password"
            EndIcon={
              <InputAdornment position="end">
                <Box
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  sx={{ cursor: "pointer" }}
                >
                  {showConfirmPassword ? (
                    <EyeIcon sx={{ color: "text.secondary" }} />
                  ) : (
                    <EyeOffIcon sx={{ color: "text.secondary" }} />
                  )}
                </Box>
              </InputAdornment>
            }
          />

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading}
              sx={{
                backgroundColor: "grayscale.900",
                color: "common.white",
                "&:hover": {
                  backgroundColor: "grayscale.800",
                },
                "&:disabled": {
                  backgroundColor: "grayscale.400",
                },
              }}
            >
              {isLoading ? "Changing Password..." : "Change Password"}
            </Button>
          </Box>
        </Box>
      </FormProvider>
    </CommonCard>
  );
}

export default ChangePassword;

