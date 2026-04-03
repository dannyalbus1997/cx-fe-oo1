"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { usePageHeader } from "@root/contexts/page-header-context";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";
import { paths } from "@root/path";
import { useGetServiceProviderListQuery } from "@root/services/app/service-provider/service-provider-api";
import { useGetFeeProfileByIdQuery, useGetFeeProfilePaymentMethodsQuery, usePostFeeProfileMutation, useUpdateFeeProfileMutation } from "@root/services/app/settings/fee-profiles/fee-api";
import { useDispatch, useSelector } from "@root/store";
import { setHideLayout } from "@root/store/settings-slice";
import type { Variants } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { Resolver } from "react-hook-form";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import type { AddFeeProfileFormValues, UseAddFeeProfileProps } from "../fee-profile.interface";
import { defaultValues, validationSchema } from "./add-fee-profile.data";

export const useAddFeeProfile = (props?: UseAddFeeProfileProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const { setTitle, setSubtitle } = usePageHeader();
  const [feeValues, setFeeValues] = useState<Record<string, any>>({});
  const { user } = useSelector((state: any) => state.auth);

  const [postFeeProfile, { isLoading: isPostingFeeProfile }] = usePostFeeProfileMutation();
  const [updateFeeProfile, { isLoading: isUpdatingFeeProfile }] = useUpdateFeeProfileMutation();
  const id = searchParams?.get("feeProfileId");

  const { data: serviceProviderData } = useGetServiceProviderListQuery();

  const { data: feeProfileData } = useGetFeeProfileByIdQuery(
    { params: { id } },
    { skip: !id }
  );

  const mode =
    props?.mode ??
    (searchParams.has("add-fee-profile")
      ? "add"
      : searchParams.has("edit-fee-profile")
        ? "edit"
        : searchParams.has("view-fee-profile")
          ? "view"
          : "add");
  const isViewMode = mode === "view";

  useEffect(() => {
    dispatch(setHideLayout(true));
    if (mode === "add") {
      setTitle("Add Fee Profile");
      setSubtitle("Create a new fee profile for transfers.");
    } else if (mode === "edit") {
      setTitle("Edit Fee Profile");
      setSubtitle("Update fee profile details.");
    } else if (mode === "view") {
      setTitle("View Fee Profile");
      setSubtitle("View fee profile details.");
    }

    return () => {
      dispatch(setHideLayout(false));
    };
  }, [mode, dispatch, setTitle, setSubtitle]);

  const methods = useForm<AddFeeProfileFormValues>({
    resolver: isViewMode
      ? undefined
      : (yupResolver(validationSchema) as Resolver<AddFeeProfileFormValues>),
    defaultValues,
    mode: "onChange",
  });

  const { handleSubmit, reset, watch } = methods;

  const serviceProviderIdRaw = watch("serviceProviderId");
  const serviceProviderId =
    (typeof serviceProviderIdRaw === "object" && serviceProviderIdRaw !== null
      ? serviceProviderIdRaw.id
      : serviceProviderIdRaw) ?? null;

  const { data: feeProfilePaymentMethodsData, isLoading: isLoadingFeeProfilePaymentMethods } = useGetFeeProfilePaymentMethodsQuery(
    { params: { serviceProviderId } },
    { skip: !serviceProviderId }
  );

  const transactionTypes = isLoadingFeeProfilePaymentMethods ? [] : feeProfilePaymentMethodsData?.data ?? [];

  // const transactionTypes = [
  //   { name: "SEPA INSTANT", slug: "SEPA_INSTANT_EUR" },
  //   { name: "SWIFT", slug: "SWIFT_EUR" },
  //   { name: "FPS", slug: "FPS_GBP" },
  //   { name: "CRYPTO EXCHANGE", slug: "CRYPTO_EXCHANGE_GBP" },
  //   { name: "FX EXCHANGE", slug: "FX_EXCHANGE_GBP" },
  //   { name: "TRANSFER BETWEEN COSMOS", slug: "TRANSFER_BETWEEN_COSMOS" },
  //   { name: "SWIFT", slug: "SWIFT_GBP" },
  //   { name: "CRYPTO EXCHANGE", slug: "CRYPTO_EXCHANGE_EUR" },
  //   { name: "SEPA", slug: "SEPA_EUR" },
  //   { name: "TRANSFER BETWEEN ACCOUNTS", slug: "TRANSFER_BETWEEN_ACCOUNTS" },
  //   { name: "CHAPS", slug: "CHAPS_GBP" },
  //   { name: "FX EXCHANGE", slug: "FX_EXCHANGE_EUR" }
  // ];

  // Map API transactionFees into feeValues state (slug -> { Incoming: {...}, Outgoing: {...} })
  const mapTransactionFeesToFeeValues = useCallback(
    (transactionFees: Record<string, any> | undefined): Record<string, any> => {
      if (!transactionFees || typeof transactionFees !== "object") return {};
      const mapped: Record<string, any> = {};
      Object.entries(transactionFees).forEach(([slug, section]) => {
        if (!section || typeof section !== "object") return;
        const normalize = (dir: Record<string, any> | undefined) => ({
          baseFee: dir?.baseFee ?? 0,
          percentage: dir?.percentage ?? 0,
          minimumFee: dir?.minimumFee ?? dir?.minFee ?? 0,
          maximumFee: dir?.maximumFee ?? dir?.maxFee ?? 0,
        });
        mapped[slug] = {
          Incoming: normalize(section.incoming),
          Outgoing: normalize(section.outgoing),
        };
      });
      return mapped;
    },
    []
  );

  useEffect(() => {
    if (!id || !feeProfileData?.data) return;
    const data = feeProfileData.data;
    const transactionFees = data.transactionFees ?? {};
    setFeeValues(mapTransactionFeesToFeeValues(transactionFees));
    const providers = serviceProviderData?.data ?? [];
    const matchedProvider = providers.find((p: any) => p.id === data.serviceProviderId) ?? null;
    reset({
      description: data.description ?? "",
      feeProfileName: data.feeProfileName ?? "",
      serviceProviderId: matchedProvider,
    });
  }, [id, feeProfileData, serviceProviderData, reset, mapTransactionFeesToFeeValues]);

  const handleFeeChange = useCallback(
    (
      sectionSlug: string,
      cardTitle: string,
      fieldName: string,
      value: number
    ) => {
      setFeeValues((prev) => ({
        ...prev,
        [sectionSlug]: {
          ...(prev[sectionSlug] || {}),
          [cardTitle]: {
            ...((prev[sectionSlug] || {})[cardTitle] || {}),
            [fieldName]: value,
          },
        },
      }));
    },
    []
  );

  const getFeeFields = (cardData: Record<string, number> | undefined) => ({
    baseFee: cardData?.baseFee ?? 0,
    percentage: cardData?.percentage ?? 0,
    minFee: cardData?.minimumFee ?? 0,
    maxFee: cardData?.maximumFee ?? 0,
  });

  const onSubmit = async (data: any) => {
    // Build transactionFees from all transaction types, sending every value (including 0)
    const transactionFees: Record<string, any> = {};

    transactionTypes.forEach(({ slug }: { slug: string }) => {
      const sectionData = feeValues[slug] ?? {};
      transactionFees[slug] = {
        incoming: getFeeFields(sectionData.Incoming),
        outgoing: getFeeFields(sectionData.Outgoing),
      };
    });

    const payload = {
      ...data,
      serviceProviderId: data.serviceProviderId?.id ?? data.serviceProviderId,
      transactionFees,
    };

    try {
      const response = await (id ? updateFeeProfile({ body: payload, params: { id } }) : postFeeProfile(payload));
      toast.success(response?.data?.message || (id ? "Fee profile updated successfully" : "Fee profile created successfully"));
      router?.push(
        `${paths?.settings?.base}?activeTab=${SettingTabEnum?.FEE_PROFILES}`
      );
      reset();
    } catch (error) {
      toast.error(error as string || (id ? "Failed to update fee profile" : "Failed to create fee profile"));
    }

  };

  const handleCancel = useCallback(() => {
    router?.push(
      `${paths?.settings?.base}?activeTab=${SettingTabEnum?.FEE_PROFILES}`
    );
  }, [router]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return {
    user,
    mode,
    methods,
    onSubmit,
    isPostingFeeProfile: isPostingFeeProfile || isUpdatingFeeProfile,
    feeValues,
    isViewMode,
    handleCancel,
    handleSubmit,
    handleFeeChange,
    containerVariants,
    itemVariants,
    transactionTypes
  };
};
