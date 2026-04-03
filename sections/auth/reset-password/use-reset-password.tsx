"use client";
import { yupResolver } from "@hookform/resolvers/yup";
import { paths } from "@root/path";
import { useResetPasswordMutation } from "@root/services/auth-api";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { resetPasswordSchema } from "./reset-password.data";

const useResetPassword = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const methods = useForm({
    resolver: yupResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });
  const { handleSubmit } = methods;
  const onSubmit = async (data: any) => {
    const payload = {
      token,
      newPassword: data.password,
    };
    try {
      const response = await resetPassword(payload).unwrap();
      toast.success(response.message ?? "Password reset successfully");
      router.push(paths.auth.base);
    } catch (error: any) {
      toast.error(error?.message ?? "something went wrong");
    }

  };
  return {
    methods,
    onSubmit,
    handleSubmit,
    isLoading,
  };
};

export default useResetPassword;
