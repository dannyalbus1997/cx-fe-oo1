"use client";

import {
  ContainerGridLayout,
  CustomDrawer,
  FormProvider,
  ItemGridLayout,
  RefreshIcon,
  RhfDatePicker,
  SearchableSelect,
} from "@root/components";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import type { MassPayoutFilterValues } from "./use-mass-payout";

function toISOString(value: unknown): string | undefined {
  if (value == null) return undefined;
  if (typeof value === "string") return value;
  const d = value as { startDate?: Date; endDate?: Date };
  const date = d?.startDate ?? d?.endDate ?? (value as Date);
  if (date instanceof Date && !isNaN(date.getTime())) return date.toISOString();
  return undefined;
}

interface MassPayoutFilterProps {
  isDrawerOpen: boolean;
  onClose: () => void;
  onApply?: (values: MassPayoutFilterValues) => void;
  onReset?: () => void;
  initialValues?: MassPayoutFilterValues;
}

const mapStatusToApi = (label?: string): string | undefined => {
  if (!label) return undefined;
  const key = label.toLowerCase();
  const mapping: Record<string, string> = {
    draft: "DRAFT",
    scheduled: "SCHEDULED",
    processing: "PROCESSING",
    partial: "PARTIAL",
    completed: "COMPLETED",
    failed: "FAILED",
    cancelled: "CANCELLED",
    disabled: "DISABLED",
    all: "All",
    pending: "PENDING",
  };
  return mapping[key] ?? label;
};

export const MassPayoutFilter = ({
  isDrawerOpen,
  onClose,
  onApply,
  onReset,
  initialValues,
}: MassPayoutFilterProps) => {
  const methods = useForm<any>({
    defaultValues: {
      status: null,
      currency: null,
      sourceAccount: null,
      method: null,
      fromDate: null,
      toDate: null,
    },
  });

  const handleResetFilter = () => {
    methods?.reset({
      status: null,
      currency: null,
      sourceAccount: null,
      method: null,
      fromDate: null,
      toDate: null,
    });
    onReset?.();
  };

  const handleApplyFilters = () => {
    const formValues = methods.getValues();
    const startDate = toISOString(formValues.fromDate);
    const endDate = toISOString(formValues.toDate);
    const rawStatusLabel =
      (formValues.status as { label?: string } | null)?.label ??
      (formValues.status as string) ??
      undefined;
    const status = mapStatusToApi(rawStatusLabel);
    const currencyCode =
      (formValues.currency as { label?: string } | null)?.label ??
      (formValues.currency as string) ??
      undefined;
    const sourceAccountId =
      (formValues.sourceAccount as { _id?: string } | null)?._id ??
      (formValues.sourceAccount as string) ??
      undefined;
    const transferMethodId =
      (formValues.method as { _id?: string } | null)?._id ??
      (formValues.method as string) ??
      undefined;
    onApply?.({
      status: status || undefined,
      currencyCode: currencyCode || undefined,
      sourceAccountId: sourceAccountId || undefined,
      transferMethodId: transferMethodId || undefined,
      startDate,
      endDate,
    });
    onClose();
  };

  const statusOptions = useMemo(
    () => [
      { _id: "1", label: "Completed" },
      { _id: "2", label: "Pending" },
      { _id: "3", label: "Partial" },
      { _id: "4", label: "Scheduled" },
      { _id: "5", label: "Failed" },
    ],
    [],
  );

  const currencyOptions = useMemo(
    () => [
      { _id: "1", label: "EUR" },
      { _id: "2", label: "GBP" },
      { _id: "3", label: "USD" },
    ],
    [],
  );

  const sourceAccountOptions = [
    { _id: "1", label: "Main Account ******1543 - Bank A" },
    { _id: "2", label: "Personal Account ******5276 - Bank A" },
    { _id: "3", label: "EURO Account ******8768 - Bank B" },
    { _id: "4", label: "Main Account 2 ******9606 - Bank D" },
    { _id: "5", label: "GBP ******9656 - SEPA" },
  ];

  const methodOptions = useMemo(
    () => [
      { _id: "1", label: "SWIFT" },
      { _id: "2", label: "SEPA" },
      { _id: "3", label: "CHAPS" },
    ],
    [],
  );

  useEffect(() => {
    if (!isDrawerOpen) return;

    const statusOption = initialValues?.status
      ? (statusOptions.find(
          (opt) =>
            opt.label?.toUpperCase() === initialValues.status?.toUpperCase(),
        ) ?? null)
      : null;

    const currencyOption = initialValues?.currencyCode
      ? (currencyOptions.find(
          (opt) => opt.label === initialValues.currencyCode,
        ) ?? null)
      : null;

    const methodOption = initialValues?.transferMethodId
      ? (methodOptions.find(
          (opt) => opt.label === initialValues.transferMethodId,
        ) ?? null)
      : null;

    methods.reset({
      status: statusOption,
      currency: currencyOption,
      sourceAccount: null,
      method: methodOption,
      fromDate: initialValues?.startDate
        ? new Date(initialValues.startDate)
        : null,
      toDate: initialValues?.endDate ? new Date(initialValues.endDate) : null,
    });
  }, [
    isDrawerOpen,
    initialValues,
    methods,
    statusOptions,
    currencyOptions,
    methodOptions,
  ]);

  return (
    <CustomDrawer
      isDrawerOpen={isDrawerOpen}
      onClose={onClose}
      title="Filters"
      footer={true}
      isFooterSection={true}
      isCancel={true}
      isOk={true}
      okText="Apply Filters"
      cancelText="Cancel"
      submitHandler={handleApplyFilters}
      cancelBtnHandler={onClose}
      showResetIcon={true}
      onFooterActionSubmit={handleResetFilter}
      footerResetIcon={
        <RefreshIcon iconColor="#000000" width="20px" height="20px" />
      }
    >
      <FormProvider methods={methods}>
        <ContainerGridLayout spacing={2}>
          <ItemGridLayout xs={12}>
            <SearchableSelect
              label="Status"
              name="status"
              options={statusOptions}
              placeholder="Select Status"
              getOptionLabel={(option: any) => option?.label || ""}
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12}>
            <SearchableSelect
              name="currency"
              label="Currency"
              options={currencyOptions}
              placeholder="Select Currency"
              getOptionLabel={(option: any) => option?.label || ""}
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12}>
            <SearchableSelect
              label="Source Account"
              name="sourceAccount"
              options={sourceAccountOptions}
              placeholder="Select Source Account"
              getOptionLabel={(option: any) => option?.label || ""}
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12}>
            <SearchableSelect
              label="Method"
              name="method"
              options={methodOptions}
              placeholder="Select Transfer Method"
              getOptionLabel={(option: any) => option?.label || ""}
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12} md={6}>
            <RhfDatePicker name="fromDate" label="From" />
          </ItemGridLayout>
          <ItemGridLayout xs={12} md={6}>
            <RhfDatePicker name="toDate" label="To" />
          </ItemGridLayout>
        </ContainerGridLayout>
      </FormProvider>
    </CustomDrawer>
  );
};
