"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { paths } from "@root/path";
import { useForm } from "react-hook-form";
import { useDispatch } from "@root/store";
import { useSelector } from "@root/store";
import { yupResolver } from "@hookform/resolvers/yup";
import { setHideLayout } from "@root/store/settings-slice";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";
import { usePageHeader } from "@root/contexts/page-header-context";
import { validationSchema, defaultValues } from "./add-fee-plan.data";
import type { UseAddFeePlanProps } from "../account-integration-fees.interface";
import type { Variants } from "framer-motion";
import {
  useAddFeePlanMutation,
  useUpdateFeePlanMutation,
  useGetFeePlanByIdQuery,
  useGetServiceProviderCurrencyListQuery,
} from "@root/services/app/settings/account-integration-fee/account-integration-fee-api";

export const useAddFeePlan = (props?: UseAddFeePlanProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const { setTitle, setSubtitle } = usePageHeader();
  const [feeValues, setFeeValues] = useState<Record<string, any>>({});
  const { user } = useSelector((state: any) => state?.auth);
  const feePlanId = searchParams?.get("feePlanId") ?? undefined;
  const mode =
    props?.mode ??
    (searchParams?.has("add-fee-plan")
      ? "add"
      : searchParams?.has("edit-fee-plan")
        ? "edit"
        : searchParams?.has("view-fee-plan")
          ? "view"
          : "add");
  const isViewMode = mode === "view";

  const { data: feePlanData, isLoading: isLoadingFeePlan } =
    useGetFeePlanByIdQuery(feePlanId!, {
      skip: !feePlanId || mode === "add",
    });
  const [addFeePlan, { isLoading: isAdding }] = useAddFeePlanMutation();
  const [updateFeePlan, { isLoading: isUpdating }] = useUpdateFeePlanMutation();

  const { data: serviceProviderCurrencyList, isLoading: isLoadingServiceProviderCurrencyList } = useGetServiceProviderCurrencyListQuery({});

  const flattenedProviderCurrencyList = useMemo(() => {
    const providerData = serviceProviderCurrencyList?.data ?? [];
    const providerMap = new Map(providerData.map((p: { id: string; name: string; code: string }) => [p.id, p]));

    if (mode === "edit" || mode === "view") {
      const feePlanItems = feePlanData?.data?.feePlanItems ?? [];
      return feePlanItems.map(
        (item: { serviceProviderId: string; currencyCode: string; feeAmount?: number }) => {
          const provider: any = providerMap.get(item.serviceProviderId);
          const feeName = `${item.serviceProviderId}_${item.currencyCode}`;
          return {
            id: item.serviceProviderId,
            name: (provider?.name  ?? "Unknown") as string,
            code: (provider?.code as string ?? "") as string,
            currencyCode: item.currencyCode,
            fee: { name: feeName, value: item.feeAmount ?? 0 },
          };
        }
      );
    }

    const list: Array<{
      id: string;
      name: string;
      code: string;
      currencyCode: string;
      fee: { name: string; value?: number };
    }> = [];
    providerData.forEach((provider: { id: string; name: string; code: string; payments?: Array<{ code: string }> }) => {
      const payments = provider?.payments ?? [];
      payments.forEach((payment: { code: string }) => {
        const feeName = `${provider.id}_${payment.code}`;
        list.push({
          id: provider.id,
          name: provider.name,
          code: provider.code,
          currencyCode: payment.code,
          fee: { name: feeName, value: 0 },
        });
      });
    });
    return list;
  }, [mode, feePlanData?.data?.feePlanItems, serviceProviderCurrencyList?.data]);

  const isSubmitting = isAdding || isUpdating;

  useEffect(() => {
    dispatch(setHideLayout(true));
    if (mode === "add") {
      setTitle("Add Fee Plan");
      setSubtitle("Create a new fee plan for account integration.");
    } else if (mode === "edit") {
      setTitle("Edit Fee Plan");
      setSubtitle("Update fee plan details.");
    } else if (mode === "view") {
      setTitle("View Fee Plan");
      setSubtitle("View fee plan details.");
    }

    return () => {
      dispatch(setHideLayout(false));
    };
  }, [mode, dispatch, setTitle, setSubtitle]);

  const methods = useForm({
    resolver: isViewMode ? undefined : yupResolver(validationSchema),
    defaultValues,
    mode: "onChange",
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    if ((mode === "edit" || mode === "view") && !feePlanId) {
      router?.push(
        `${paths?.settings?.base}?activeTab=${SettingTabEnum?.ACCOUNT_INTEGRATION_FEE}`
      );
    }
  }, [mode, feePlanId, router]);

  useEffect(() => {
    if ((mode === "edit" || mode === "view") && feePlanData?.data) {
      const data = feePlanData.data;
      reset({
        feePlanName: data?.name ?? "",
      });
      const feeValuesMap: Record<string, number> = {};
      flattenedProviderCurrencyList.forEach((config: any) => {
        feeValuesMap[config.fee.name] = config.fee?.value ?? 0;
      });
      setFeeValues(feeValuesMap);
    }
  }, [feePlanData, mode, reset, flattenedProviderCurrencyList]);

  const handleFeeChange = useCallback((name: string, value: number) => {
    setFeeValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const onSubmit = async (data: { feePlanName: string }) => {
    try {
      const list = flattenedProviderCurrencyList;
      const feePlanItems = list.map((item: any) => ({
        serviceProviderId: item.id,
        feeAmount: feeValues?.[item.fee.name] ?? item.fee?.value ?? 0,
        currencyCode: item.currencyCode,
      }));
      const formData = {
        name: data?.feePlanName,
        isActive: true,
        feePlanItems,
      };
      if (mode === "add") {
        await addFeePlan(formData).unwrap();
        toast.success("Fee plan created successfully");
        handleCancel();
      } else if (mode === "edit" && feePlanId) {
        await updateFeePlan({
          id: feePlanId,
          ...formData,
        }).unwrap();
        toast.success("Fee plan updated successfully");
        handleCancel();
      }
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Something went wrong");
    }
  };

  const handleCancel = useCallback(() => {
    router?.push(
      `${paths?.settings?.base}?activeTab=${SettingTabEnum?.ACCOUNT_INTEGRATION_FEE}`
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

  const isEditOrViewLoading =
    (mode === "edit" || mode === "view") &&
    feePlanId &&
    (isLoadingFeePlan || !feePlanData?.data);

  return {
    user,
    mode,
    methods,
    onSubmit,
    feeValues,
    isViewMode,
    handleCancel,
    itemVariants,
    handleSubmit,
    handleFeeChange,
    containerVariants,
    isLoadingFeePlan: isEditOrViewLoading || isLoadingFeePlan,
    isSubmitting,
    serviceProviderCurrencyListFlat: flattenedProviderCurrencyList,
    isLoadingServiceProviderCurrencyList,
  };
};
