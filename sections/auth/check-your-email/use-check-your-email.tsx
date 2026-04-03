"use client";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  useVerifyEmailMutation,
  useResetCodeMutation,
} from "@root/services/auth-api";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { checkYourEmailSchema } from "./check-your-email.data";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";

const useCheckYourEmail = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const router = useRouter();

  const methods = useForm({
    resolver: yupResolver(checkYourEmailSchema),
    defaultValues: {
      verificationCode: "",
    },
  });

  const { handleSubmit, reset } = methods;
  const [verifyEmail, { isLoading }] = useVerifyEmailMutation();
  const [resetCode, { isLoading: resetCodeLoading }] = useResetCodeMutation();

  const onSubmit = async (data: any) => {
    const payload = {
      otp: data.verificationCode,
      email: email,
    };
    try {
      const response = await verifyEmail(payload).unwrap();
      toast.success(response.message ?? "Email verified successfully");
      router.push(
        paths.auth.resetPassword +
          `?token=${response?.data?.token}`
      );
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong");
    }
  };

  const handleResetCode = async () => {
    const payload = {
      email,
    };
    try {
      const response = await resetCode(payload).unwrap();
      toast.success(response.data.message ?? "Code reset successfully");
      reset();
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong");
    }
  };
  return {
    methods,
    onSubmit,
    handleSubmit,
    handleResetCode,
    isLoading,
    resetCodeLoading,
  };
};

export default useCheckYourEmail;
