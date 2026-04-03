"use client";

import { Box } from "@mui/material";
import { useMemo, useEffect } from "react";
import { CustomDrawer, RefreshIcon, FormProvider, SearchableSelect, CustomLabel } from "@root/components";
import { useForm } from "react-hook-form";
import { useGetServiceProviderPaymentMethodsQuery } from "@root/services/app/service-provider/service-provider-api";

const PAYMENT_FREQUENCY_OPTIONS = [
  { _id: "1", label: "Daily" },
  { _id: "2", label: "Weekly" },
  { _id: "3", label: "Monthly" },
];

const ACTIVE_OPTIONS = [
  { _id: "1", label: "Yes", value: true },
  { _id: "2", label: "No", value: false },
];

interface AppliedFilters {
  paymentFrequency?: string;
  transferMethod?: string;
  isActive?: boolean;
}

interface PaymentsListFilterProps {
  isDrawerOpen: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
  onReset: () => void;
  appliedFilters?: AppliedFilters;
}

export const PaymentsListFilter = ({
  isDrawerOpen,
  onClose,
  onApply,
  onReset,
  appliedFilters,
}: PaymentsListFilterProps) => {
  const methods = useForm({
    defaultValues: {
      paymentFrequency: null,
      transferMethod: null,
      active: null,
    },
  });

  const { data: paymentMethodsResponse, isLoading: isLoadingTransferMethods, refetch: refetchPaymentMethods } =
    useGetServiceProviderPaymentMethodsQuery(
      { params: { currencyCode: "" } },
      {
      skip: !isDrawerOpen,
      refetchOnMountOrArgChange: true,
      }
    );

  useEffect(() => {
    if (isDrawerOpen) refetchPaymentMethods();
  }, [isDrawerOpen, refetchPaymentMethods]);

  const transferMethodOptions = useMemo(
    () =>
      paymentMethodsResponse?.data?.records?.map((pm: any) => ({
        _id: String(pm?.slug ?? "").trim() || String(pm?.name ?? "").trim(),
        label: pm.name,
      })) ?? [],
    [paymentMethodsResponse]
  );

  const handleResetFilter = () => {
    methods.reset();
    onReset();
  };

  const handleApplyFilters = () => {
    onApply(methods.getValues());
    onClose();
  };

  useEffect(() => {
    if (!isDrawerOpen) return;
    const paymentFrequency =
      appliedFilters?.paymentFrequency != null
        ? PAYMENT_FREQUENCY_OPTIONS.find((o) => o.label === appliedFilters.paymentFrequency) ?? null
        : null;
    const transferMethod =
      appliedFilters?.transferMethod != null && appliedFilters.transferMethod !== ""
        ? transferMethodOptions.find((o) => o._id === appliedFilters.transferMethod) ?? null
        : null;
    const active =
      appliedFilters?.isActive !== undefined
        ? ACTIVE_OPTIONS.find((o) => o.value === appliedFilters.isActive) ?? null
        : null;
    methods.reset({ paymentFrequency, transferMethod, active } as any);
  }, [
    isDrawerOpen,
    appliedFilters?.paymentFrequency,
    appliedFilters?.transferMethod,
    appliedFilters?.isActive,
    transferMethodOptions,
    methods,
  ]);

  const fieldContainerStyle = {
    mb: 2,
  };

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
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
            "& .MuiAutocomplete-root .MuiOutlinedInput-root": {
              height: "38px !important",
              minHeight: "38px !important",
              maxHeight: "38px !important",
              display: "flex !important",
              alignItems: "center !important",
            },
            "& .MuiAutocomplete-root .MuiOutlinedInput-input": {
              padding: "8px 12px !important",
              fontSize: "14px !important",
              lineHeight: "1.5 !important",
              height: "100% !important",
              display: "flex !important",
              alignItems: "center !important",
            },
            "& .MuiAutocomplete-root .MuiInputBase-input": {
              padding: "0 !important",
              height: "100% !important",
              display: "flex !important",
              alignItems: "center !important",
            },
            "& .MuiAutocomplete-root .MuiInputBase-input::placeholder": {
              opacity: "1 !important",
              color: "#757575 !important",
              fontSize: "14px !important",
              lineHeight: "1.5 !important",
            },
          }}
        >
          {/* Payment Frequency Filter */}
          <Box sx={fieldContainerStyle}>
            <CustomLabel label="Payment Frequency" />
            <Box sx={{ mt: 0.5 }}>
              <SearchableSelect
                name="paymentFrequency"
                options={PAYMENT_FREQUENCY_OPTIONS}
                placeholder="Select"
                getOptionLabel={(option: any) => option?.label || ""}
              />
            </Box>
          </Box>

          {/* Transfer Method Filter */}
          <Box sx={fieldContainerStyle}>
            <CustomLabel label="Transfer Method" />
            <Box sx={{ mt: 0.5 }}>
              <SearchableSelect
                name="transferMethod"
                options={transferMethodOptions}
                placeholder={isLoadingTransferMethods ? "Loading..." : "Select"}
                getOptionLabel={(option: any) => option?.label ?? ""}
                isOptionEqualToValue={(option, value) =>
                  option?._id === value?._id || option?.label === value?.label
                }
                loading={isLoadingTransferMethods}
              />
            </Box>
          </Box>

          {/* Active Filter */}
          <Box sx={fieldContainerStyle}>
            <CustomLabel label="Active" />
            <Box sx={{ mt: 0.5 }}>
              <SearchableSelect
                name="active"
                options={ACTIVE_OPTIONS}
                placeholder="Select"
                getOptionLabel={(option: any) => option?.label || ""}
              />
            </Box>
          </Box>
        </Box>
      </FormProvider>
    </CustomDrawer>
  );
};

