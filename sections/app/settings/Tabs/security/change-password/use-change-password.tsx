"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useChangePasswordMutation } from "@root/services/auth-api";
import toast from "react-hot-toast";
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

const useChangePassword = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const methods = useForm({
    resolver:yupResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { handleSubmit,reset } = methods;

  const onSubmit =  async (data: any) => {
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

  return {
    methods,
    onSubmit,
    handleSubmit,
    showCurrentPassword,
    setShowCurrentPassword,
    showNewPassword,
    setShowNewPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    isLoading,
  };
};

export default useChangePassword;

