"use client";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import { validationSchema, defaultValues } from "./request-account-modal.data";
import { useRequestNewAccountMutation } from "@root/services/app/users-accounts/users-accounts.api";

interface UseRequestAccountModalProps {
  onClose: () => void;
}

const useRequestAccountModal = ({ onClose }: UseRequestAccountModalProps) => {
  const [requestNewAccount, { isLoading: isRequestingNewAccount }] = useRequestNewAccountMutation();

  const methods = useForm({
    resolver: yupResolver(validationSchema) as any,
    defaultValues,
  });

  const { reset, watch, setError } = methods;

  const selectedCurrency = watch("currencyCode");

  const handleSubmit = async (data: any) => {
    try {
      const payload = {
        currencyCode: data.currencyCode?.code || "",
        currencyType: data?.currencyCode?.type || "",
        country: data.country?.alpha2 || "",
        notes: data.notes || "",
      };
      await requestNewAccount(payload)?.unwrap();
      toast.success("Fiat account request submitted successfully.");
      reset();
      onClose();
    } catch (error: any) {
      const message =
        error?.data?.message ??
        error?.data?.errors?.[0] ??
        error?.message ??
        "Something went wrong. Please try again.";
      toast.error(message);
      if (message && /notes/i.test(message)) {
        setError("notes", { type: "server", message });
      }
    }
  };

  return {
    methods,
    handleSubmit,
    selectedCurrency,
    isRequestingNewAccount,
  };
};

export default useRequestAccountModal;

