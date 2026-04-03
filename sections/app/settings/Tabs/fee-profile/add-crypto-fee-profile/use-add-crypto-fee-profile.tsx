"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { usePageHeader } from "@root/contexts/page-header-context";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";
import { paths } from "@root/path";
import { setHideLayout } from "@root/store/settings-slice";
import { useDispatch } from "@root/store";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { Resolver } from "react-hook-form";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { defaultValues, validationSchema } from "./add-crypto-fee-profile.data";
import type { AddCryptoFeeProfileFormValues } from "./add-crypto-fee-profile.interface";

export const useAddCryptoFeeProfile = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { setTitle, setSubtitle } = usePageHeader();
  const [feeValues, setFeeValues] = useState<Record<string, Record<string, number>>>({});

  useEffect(() => {
    dispatch(setHideLayout(true));
    setTitle("Add New Crypto Fee Profile");
    setSubtitle(
      "Customize and manage fee configurations for cryptocurrency transactions."
    );
    return () => {
      dispatch(setHideLayout(false));
    };
  }, [dispatch, setTitle, setSubtitle]);

  const methods = useForm<AddCryptoFeeProfileFormValues>({
    resolver: yupResolver(validationSchema) as Resolver<AddCryptoFeeProfileFormValues>,
    defaultValues,
    mode: "onChange",
  });

  const { handleSubmit } = methods;

  const handleFeeChange = useCallback(
    (tokenId: string, fieldName: string, value: number) => {
      setFeeValues((prev) => ({
        ...prev,
        [tokenId]: {
          ...(prev[tokenId] || {}),
          [fieldName]: value,
        },
      }));
    },
    []
  );

  const handleCancel = useCallback(() => {
    router?.push(
      `${paths?.settings?.base}?activeTab=${SettingTabEnum?.FEE_PROFILES}`
    );
  }, [router]);

  const onSubmit = async (data: AddCryptoFeeProfileFormValues) => {
    try {
      // TODO: Replace with actual crypto fee profile API when available
      const payload = { ...data, feeValues };
      void payload; // will be used when API is integrated
      toast.success("Crypto fee profile created successfully");
      router?.push(
        `${paths?.settings?.base}?activeTab=${SettingTabEnum?.FEE_PROFILES}`
      );
    } catch (error) {
      toast.error((error as string) || "Failed to create crypto fee profile");
    }
  };

  return {
    methods,
    onSubmit,
    handleSubmit,
    handleCancel,
    handleFeeChange,
    feeValues,
  };
};
