 "use client";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForgotPasswordMutation } from "@root/services/auth-api";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { forgotPasswordSchema } from "./forgot-password.data";

const useForgotPassword = () => {
  const methods = useForm({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const { handleSubmit } = methods;
const [forgotPassword, { isLoading }] =useForgotPasswordMutation()
  const onSubmit = async (data: any) => {
    const payload = {
      email: data.email,
    };
    try {
      const response = await forgotPassword(payload).unwrap();
      toast.success(response?.message?? "Password reset link sent to your email");
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong");
    } 
  };
  return {
    methods,
    onSubmit,
    handleSubmit,
    isLoading,
  };
};

export default useForgotPassword;
