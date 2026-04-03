"use client";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { loginSchema } from "./login.data";
import { useState } from "react";
import { useLoginMutation } from "@root/services/auth-api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";

const useLogin = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [login, { isLoading }] = useLoginMutation();
  const router = useRouter();
  const methods = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      keepLoggedIn: false,
    },
  });

  const { handleSubmit } = methods;

  const onSubmit = async (data: any) => {
    const payload = {
      email: data.email,
      password: data.password,
    };
    try {
      const response = await login(payload).unwrap();
      if(response?.data?.requires2FA) {
        toast.success(response?.message);
        router.push(paths.auth.login2FA + `?userId=${response?.data?.userId}&email=${response?.data?.email}`);
      } else {
        toast.success(response?.message);
        router.push(paths.dashboard);
      }
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong");
    }
  };
  return {
    methods,
    onSubmit,
    handleSubmit,
    showPassword,
    setShowPassword,
    isLoading,
  };
};

export default useLogin;
