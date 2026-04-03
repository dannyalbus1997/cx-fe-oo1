"use client";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { changePasswordSchema } from "./change-password.data";

const useChangePassword = () => {
  const methods = useForm({
    resolver: yupResolver(changePasswordSchema),
    defaultValues: {
      email: "",
      password: "",
      keepLoggedIn: false,
    },
  });

  const { handleSubmit } = methods;

  const onSubmit = (data: any) => {
    console.log("Login data:", data);
  };
  return {
    methods,
    onSubmit,
    handleSubmit,
  };
};

export default useChangePassword;
