"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { paths } from "@root/path";
import { PAGINATION } from "@root/utils";
import { formSchema, formDefaultValues } from "./start-new-payout-data";
import {
  useCsvValidationMutation,
  usePostBeneficiariesManualMutation,
  usePostMassPayoutMutation,
  useGetMassPayoutAccountsQuery,
  useUpdateMassPayoutBeneficiaryMutation,
} from "@root/services/app/mass-payout/mass-payout-api";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";

type ProviderObject = {
  id: string;
  name: string;
  code: string;
  isActive?: boolean;
  description?: string;
  [key: string]: unknown;
};

type AccountRecord = {
  id: string;
  currencyCode?: string;
  provider?: ProviderObject;
  serviceProvider?: ProviderObject;
  [key: string]: unknown;
};

function getTransferMethodId(transferMethod: unknown): string {
  if (transferMethod == null) return "";
  if (typeof transferMethod === "string") return transferMethod;
  if (typeof transferMethod === "object" && transferMethod !== null && "_id" in transferMethod) {
    return String((transferMethod as { _id: string })._id);
  }
  return "";
}

function toIsoDate(value: unknown): string | undefined {
  if (value == null || value === "") return undefined;
  const d = dayjs(value as string | number | Date | Dayjs | null | undefined);
  return d.isValid() ? d.format("YYYY-MM-DD") : undefined;
}

function toExecutionTime(value: unknown): string | undefined {
  if (value == null || value === "") return undefined;
  const d = dayjs(value as string | number | Date | Dayjs | null | undefined);
  return d.isValid() ? d.format("HH:mm") : undefined;
}

function getDayOfWeek(day: unknown): string | undefined {
  if (day == null) return undefined;
  if (typeof day === "object" && day !== null && "_id" in day) {
    return String((day as { _id: string })._id);
  }
  return typeof day === "string" ? day : undefined;
}

function getProviderName(selectedAccount: AccountRecord | null | undefined): string {
  const providerObj = selectedAccount?.provider ?? selectedAccount?.serviceProvider;
  if (providerObj && typeof providerObj === "object" && "name" in providerObj) {
    return String(providerObj.name ?? "");
  }
  return "";
}

function buildMassPayoutPayload(
  values: Record<string, unknown>,
  selectedAccount: AccountRecord | null | undefined
): Record<string, unknown> {
  const paymentTypeForm = values.paymentType as string;
  const isScheduled = paymentTypeForm === "scheduled" || paymentTypeForm === "later";
  const type = paymentTypeForm === "instantly" ? "Instant" : "Scheduled";

  const massPayoutId = values.massPayoutId ?? "";
  const title = values.payoutTitle ?? "";
  const sourceAccountId = values.sourceAccount ?? "";
  const currencyCode = values.accountCurrency ?? "";
  const paymentType = (getTransferMethodId(values.transferMethod) || "").toUpperCase();
  const provider = getProviderName(selectedAccount);

  let schedule: Record<string, unknown> | undefined;
  if (type === "Scheduled" && isScheduled) {
    const frequency = (values.paymentFrequency as string) ?? "daily";
    schedule = {
      frequency: frequency.charAt(0).toUpperCase() + frequency.slice(1),
      startDate: toIsoDate(values.startDate),
      endDate: toIsoDate(values.endDate),
      executionTime: toExecutionTime(values.paymentTime),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
    if (frequency === "weekly") {
      const dayOfWeek = getDayOfWeek(values.day);
      if (dayOfWeek != null) schedule.dayOfWeek = dayOfWeek;
    }
    if (frequency === "monthly") {
      const dayOfMonth = values.dayOfMonth as number | null | undefined;
      if (dayOfMonth != null) schedule.dayOfMonth = dayOfMonth;
    }
  }

  const payload: Record<string, unknown> = {
    massPayoutId,
    title,
    sourceAccountId,
    currencyCode,
    paymentType,
    provider,
    type,
    ...(type === "Scheduled" && schedule != null ? { schedule } : {}),
  };

  return payload;
}

export const useStartNewPayout = () => {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const [csvValidation] = useCsvValidationMutation();
  const [postBeneficiariesManual] = usePostBeneficiariesManualMutation();
  const [updateMassPayoutBeneficiary] = useUpdateMassPayoutBeneficiaryMutation();
  const [postMassPayout, { isLoading: isSubmitting }] = usePostMassPayoutMutation();
  const { data: accountsData } = useGetMassPayoutAccountsQuery({
    params: { limit: PAGINATION?.PAGE_LIMIT, offset: PAGINATION?.CURRENT_PAGE },
  });

  const methods = useForm({
    resolver: yupResolver(formSchema),
    defaultValues: formDefaultValues,
  });

  const handleNext = async () => {
    const currentValues = methods?.getValues();

    if (activeStep === 0) {
      const isValid = await methods.trigger([
        "payoutTitle",
        "accountCurrency",
        "sourceAccount",
        "transferMethod",
      ]);

      if (!currentValues?.sourceAccount) {
        toast.error("Please select source account to continue");
      }

      if (isValid) {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
      }
      return;
    }
    if (activeStep === 1) {
      if (!currentValues?.addBeneficiaries) {
        methods.setError("addBeneficiaries", {
          type: "manual",
          message: "Please select a method to add beneficiaries",
        });
        return;
      }

      if (currentValues?.addBeneficiaries === "uploadFile") {
        if (!currentValues?.uploadedFile) {
          methods.setError("uploadedFile", {
            type: "manual",
            message: "Please upload a file",
          });
          return;
        }
        try {
          const formData = new FormData();
          formData.append("file", currentValues?.uploadedFile as File);
          const response = await csvValidation(formData).unwrap();
          if (response?.data) {
            methods.setValue("massPayoutId", response?.data?.massPayoutId);
          }
          methods.clearErrors();
          setActiveStep((prev) => prev + 1);
        } catch (err: any) {
          methods.setError("uploadedFile", {
            type: "manual",
            message: err?.data?.message ?? "CSV validation failed",
          });
        }
        return;
      }

      if (currentValues?.addBeneficiaries === "addManually") {
        if (!currentValues?.selectedBeneficiaries?.length) {
          methods.setError("selectedBeneficiaries", {
            type: "manual",
            message: "Please select at least one beneficiary",
          });
          return;
        }
        try {
          const response = await postBeneficiariesManual({
            beneficiaryAccountIds: currentValues?.selectedBeneficiaries,
          })?.unwrap();
          if (response?.data?.massPayoutId) {
            methods.setValue("massPayoutId", response.data.massPayoutId);
          }
          methods.clearErrors();
          setActiveStep((prev) => prev + 1);
        } catch (err: any) {
          methods.setError("selectedBeneficiaries", {
            type: "manual",
            message: err?.data?.message ?? "Failed to add beneficiaries",
          });
        }
        return;
      }
    }

    if (activeStep === 2 && currentValues?.addBeneficiaries === "addManually") {
      const massPayoutId = currentValues?.massPayoutId as string | undefined;
      const selectedIds = (currentValues?.selectedBeneficiaries ?? []) as string[];
      const beneficiaryAmounts = (currentValues?.beneficiaryAmounts ?? {}) as Record<string, string>;
      if (!massPayoutId || selectedIds.length === 0) {
        setActiveStep((prev) => prev + 1);
        return;
      }
      const body = selectedIds.map((beneficiaryAccountId) => ({
        beneficiaryAccountId,
        amount: beneficiaryAmounts[beneficiaryAccountId] ?? "0",
      }));
      try {
        await updateMassPayoutBeneficiary({
          massPayoutId,
          body: body as unknown as Record<string, unknown>,
        }).unwrap();
        toast.success("Amounts updated successfully");
      } catch (err: any) {
        toast.error(err?.data?.message ?? "Failed to update beneficiary amounts");
        return;
      }
      setActiveStep((prev) => prev + 1);
      return;
    }

    setActiveStep((prev) => prev + 1);
  };


  const massPayoutId = methods.watch("massPayoutId");

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSubmitPayout = async () => {
    const values = methods.getValues();
    const records = (accountsData?.data?.records ?? []) as AccountRecord[];
    const selectedAccount = records.find(
      (r) => r?.id === values.sourceAccount
    ) ?? null;

    const payload = buildMassPayoutPayload(values, selectedAccount);

    if (!payload.massPayoutId) {
      toast.error("Missing mass payout reference. Please complete beneficiary step.");
      return;
    }

    try {
      await postMassPayout(payload).unwrap();
      toast.success("Mass payout submitted successfully.");
      router?.push?.(paths?.massPayout?.base);
    } catch (err: any) {
      toast.error(err?.data?.message ?? "Failed to submit mass payout.");
    }
  };

  const handleCancel = () => {
    router?.push?.(paths?.massPayout?.base);
  };

  return {
    methods,
    onSubmit: handleSubmitPayout,
    handleBack,
    handleNext,
    activeStep,
    handleCancel,
    massPayoutId,
    isSubmitting,
  };
};
