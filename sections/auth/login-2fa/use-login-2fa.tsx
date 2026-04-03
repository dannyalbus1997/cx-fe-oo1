"use client";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { login2FASchema } from "./login-2fa.data";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import { useSignInWith2faMutation } from "@root/services/auth-api";

const useLogin2FA = () => {
  const searchParams = useSearchParams();
  const userId = searchParams.get("userId");
  const email = searchParams.get("email");
  const router = useRouter();

  const methods = useForm({
    resolver: yupResolver(login2FASchema),
    defaultValues: {
      verificationCode: "",
    },
  });

  const { handleSubmit, reset } = methods;
  const [verify2FA, { isLoading }] = useSignInWith2faMutation();
  


  const onSubmit = async (data: any) => {
    const payload = {
      userId,
      token: data.verificationCode,
    };
    try {
      const response = await verify2FA(payload).unwrap();
      toast.success(response.message ?? "login");
      router.push(paths.dashboard);
      reset()
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong");
    }
  };

  const handleResendCode =  () => {
    router.push(paths.auth.base)
  };
  
  return {
    methods,
    onSubmit,
    handleSubmit,
    handleResendCode,
    isLoading,
  };
};

export default useLogin2FA;

