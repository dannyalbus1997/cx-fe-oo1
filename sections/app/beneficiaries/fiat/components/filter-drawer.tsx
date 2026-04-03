"use client";

import { useEffect, useMemo, useRef } from "react";
import dayjs from "dayjs";
import {
  BoxLayout,
  CustomDrawer,
  FormProvider,
  RefreshIcon,
} from "@root/components";
import { RHFDateRangePicker, SearchableSelect } from "@root/components/rhf";
import type { UseFormReturn } from "react-hook-form";

type TransferMethodOption = { _id: string; label: string; allIds?: string[] };
type SelectOption = { _id: string; label: string };

const getOptionLabel = (option: SelectOption | string | null) =>
  !option ? "" : typeof option === "string" ? option : option?.label ?? "";
const isOptionEqualToValue = (option: SelectOption | string | null, value: SelectOption | string | null) => {
  if (!option || !value) return false;
  if (typeof option === "string" && typeof value === "string") return option === value;
  return (option as SelectOption)?._id === (value as SelectOption)?._id || (option as SelectOption)?.label === (value as SelectOption)?.label;
};

interface FilterDrawerProps {
  isDrawerOpen: boolean;
  onClose: () => void;
  onApplyFilters: () => void;
  onResetFilter: () => void;
  methods: UseFormReturn<any>;
  isLoadingFilterOptions: boolean;
  beneficiaryNameOptions: Array<{ _id: string; label: string }>;
  currencyOptions: Array<{ _id: string; label: string }>;
  transferMethodOptions: Array<TransferMethodOption>;
  transferMethodOptionsByCurrency: Map<string, Array<TransferMethodOption>>;
  beneficiaryTypeOptions: Array<{ _id: string; label: string }>;
}

const FilterDrawer = ({
  isDrawerOpen,
  onClose,
  onApplyFilters,
  onResetFilter,
  methods,
  isLoadingFilterOptions,
  beneficiaryNameOptions,
  currencyOptions,
  transferMethodOptions,
  transferMethodOptionsByCurrency,
  beneficiaryTypeOptions,
}: FilterDrawerProps) => {
  const selectedCurrency = methods.watch("currency");
  const selectedCurrencyCode = useMemo(() => {
    if (!selectedCurrency) return null;
    const code = typeof selectedCurrency === "string" ? selectedCurrency : (selectedCurrency as any)?._id ?? (selectedCurrency as any)?.label;
    return code ? String(code).toUpperCase() : null;
  }, [selectedCurrency]);

  const effectiveTransferMethodOptions = useMemo(() => {
    if (selectedCurrencyCode && transferMethodOptionsByCurrency.has(selectedCurrencyCode)) {
      return transferMethodOptionsByCurrency.get(selectedCurrencyCode) ?? [];
    }
    return transferMethodOptions;
  }, [selectedCurrencyCode, transferMethodOptionsByCurrency, transferMethodOptions]);

  const prevCurrencyCodeRef = useRef<string | null | undefined>(undefined);
  useEffect(() => {
    const prev = prevCurrencyCodeRef.current;
    prevCurrencyCodeRef.current = selectedCurrencyCode;
    if (prev !== undefined && prev !== selectedCurrencyCode) {
      methods.setValue("transferMethod", null, { shouldValidate: false });
    }
  }, [selectedCurrencyCode, methods]);

  useEffect(() => {
    const subscription = methods.watch((value, { name }) => {
      if (name === "dateCreated" && value.dateCreated) {
        const dateRange = value.dateCreated as any;
        const today = dayjs().endOf("day");
        let needsUpdate = false;
        const updatedRange = { ...dateRange };
        if (dateRange?.startDate) {
          const startDate = dayjs(dateRange.startDate instanceof Date ? dateRange.startDate : String(dateRange.startDate));
          if (startDate.isValid() && startDate.isAfter(today)) {
            updatedRange.startDate = today.toDate();
            needsUpdate = true;
          }
        }
        if (dateRange?.endDate) {
          const endDate = dayjs(dateRange.endDate instanceof Date ? dateRange.endDate : String(dateRange.endDate));
          if (endDate.isValid() && endDate.isAfter(today)) {
            updatedRange.endDate = today.toDate();
            needsUpdate = true;
          }
        }
        if (needsUpdate) {
          methods.setValue("dateCreated", updatedRange, { shouldValidate: false });
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [methods]);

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
      submitHandler={onApplyFilters}
      cancelBtnHandler={onClose}
      showResetIcon={true}
      onFooterActionSubmit={onResetFilter}
      footerResetIcon={
        <RefreshIcon iconColor="#000000" width="20px" height="20px" />
      }
    >
      <FormProvider methods={methods}>
        <BoxLayout
          customStyles={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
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
          <SearchableSelect
            name="beneficiaryName"
            label="Beneficiary Name"
            placeholder={isLoadingFilterOptions ? "Loading..." : "Select beneficiary name"}
            options={beneficiaryNameOptions}
            loading={isLoadingFilterOptions}
            getOptionLabel={getOptionLabel}
            isOptionEqualToValue={isOptionEqualToValue}
            renderOption={(props: any, option: any, state: any) => {
              const {  ...restProps } = props;
              const uniqueKey = option?._id
                ? `beneficiary-name-${option._id}`
                : `beneficiary-name-idx-${state?.index ?? 'unknown'}`;
              return (
                <li key={uniqueKey} {...restProps}>
                  {option?.label || ""}
                </li>
              );
            }}
            sx={{
              mt: 1,
            }}
          />
          <SearchableSelect
            name="beneficiaryType"
            label="Beneficiary Type"
            placeholder="Select beneficiary type"
            options={beneficiaryTypeOptions}
            getOptionLabel={getOptionLabel}
            isOptionEqualToValue={isOptionEqualToValue}
            sx={{
              mt: 1,
            }}
          />
          <SearchableSelect
            name="currency"
            label="Currency"
            placeholder={isLoadingFilterOptions ? "Loading..." : "Select currency"}
            options={currencyOptions}
            loading={isLoadingFilterOptions}
            getOptionLabel={getOptionLabel}
            isOptionEqualToValue={isOptionEqualToValue}
            slotProps={{
              listbox: { sx: { maxHeight: 160 } },
            }}
            sx={{
              mt: 1,
            }}
          />
          <SearchableSelect
            name="transferMethod"
            label="Transfer Method"
            placeholder={!selectedCurrencyCode ? "Select currency first" : isLoadingFilterOptions ? "Loading..." : "Select transfer method"}
            options={effectiveTransferMethodOptions}
            loading={isLoadingFilterOptions}
            disabled={!selectedCurrencyCode}
            getOptionLabel={getOptionLabel}
            isOptionEqualToValue={isOptionEqualToValue}
            slotProps={{
              listbox: { sx: { maxHeight: 200 } },
            }}
            sx={{
              mt: 1,
            }}
          />
          <RHFDateRangePicker
            name="dateCreated"
            label="Date Created"
            size="small"
            fullWidth
            placeholder="dd/mm/yyyy"
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                height: "38px !important",
                minHeight: "38px !important",
                maxHeight: "38px !important",
                display: "flex !important",
                alignItems: "center !important",
                paddingLeft: "12px !important",
              },
              "& .MuiOutlinedInput-input": {
                padding: "8px 12px !important",
                paddingLeft: "12px !important",
                fontSize: "14px !important",
                lineHeight: "1.5 !important",
                height: "100% !important",
                display: "flex !important",
                alignItems: "center !important",
              },
              "& .MuiInputBase-input": {
                paddingLeft: "12px !important",
                paddingRight: "12px !important",
                paddingTop: "8px !important",
                paddingBottom: "8px !important",
                height: "100% !important",
                display: "flex !important",
                alignItems: "center !important",
              },
              "& .MuiInputBase-input::placeholder": {
                opacity: "1 !important",
                color: "#757575 !important",
                fontSize: "14px !important",
                lineHeight: "1.5 !important",
              },
            }}
          />
        </BoxLayout>
      </FormProvider>
    </CustomDrawer>
  );
};

export default FilterDrawer;
