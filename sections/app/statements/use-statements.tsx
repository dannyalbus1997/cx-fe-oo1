"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import type { StatementFormValues } from "./statements-interface";

const PRESET_PERIODS = [
  "current-month",
  "last-month",
  "3-months",
  "6-months",
  "current-year",
] as const;

const getDateRangeForPeriod = (
  period: string
): { startDate: Date; endDate: Date } | null => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = today.getFullYear();
  const month = today.getMonth();

  switch (period) {
    case "current-month": {
      const start = new Date(year, month, 1);
      const end = new Date(year, month + 1, 0);
      return { startDate: start, endDate: end };
    }
    case "last-month": {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0);
      return { startDate: start, endDate: end };
    }
    case "3-months": {
      const start = new Date(today);
      start.setMonth(start.getMonth() - 3);
      return { startDate: start, endDate: new Date(today) };
    }
    case "6-months": {
      const start = new Date(today);
      start.setMonth(start.getMonth() - 6);
      return { startDate: start, endDate: new Date(today) };
    }
    case "current-year": {
      const start = new Date(year, 0, 1);
      return { startDate: start, endDate: new Date(today) };
    }
    default:
      return null;
  }
};

const useStatements = () => {
  const router = useRouter();
  const [selectedAccount, setSelectedAccount] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<string>("");
  const [accountError, setAccountError] = useState<string | null>(null);
  const [dateRangeError, setDateRangeError] = useState<string | null>(null);

  const methods = useForm<StatementFormValues>({
    defaultValues: {
      startDate: null,
      endDate: null,
    },
  });

  const { watch, setValue } = methods;
  const startDate = watch("startDate");
  const endDate = watch("endDate");

  useEffect(() => {
    if (selectedAccount) setAccountError(null);
  }, [selectedAccount]);

  useEffect(() => {
    const hasPreset =
      selectedPeriod && PRESET_PERIODS.includes(selectedPeriod as any);
    const hasCustom = startDate && endDate;
    if (hasPreset || hasCustom) setDateRangeError(null);
  }, [selectedPeriod, startDate, endDate]);

  function navigateWithParams(
    account: string,
    period: string | undefined,
    start: Date,
    end: Date
  ) {
    const params = new URLSearchParams();
    params.set("account", account);
    if (period) params.set("period", period);
    params.set("startDate", start.toISOString().split("T")[0]);
    params.set("endDate", end.toISOString().split("T")[0]);
    router.push(`/statements/generate-statements?${params.toString()}`);
  }

  function handleNavigateToView(period?: string) {
    if (!selectedAccount) {
      setAccountError("Please select an account");
      return;
    }
    setAccountError(null);

    const periodToUse = period ?? selectedPeriod;

    if (periodToUse && PRESET_PERIODS.includes(periodToUse as any)) {
      const range = getDateRangeForPeriod(periodToUse);
      if (range) {
        setDateRangeError(null);
        navigateWithParams(
          selectedAccount,
          periodToUse,
          range.startDate,
          range.endDate
        );
      }
      return;
    }

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (start > end) {
        setDateRangeError("Start date must be before or equal to end date");
        return;
      }
      setDateRangeError(null);
      navigateWithParams(selectedAccount, undefined, start, end);
      return;
    }

    setDateRangeError(
      "Please select a period or choose a custom date range (start and end date)."
    );
  }

  function handleGenerateStatement() {
    if (!selectedAccount) {
      setAccountError("Please select an account");
      return;
    }
    setAccountError(null);

    const periodToUse = selectedPeriod;
    const isPreset =
      periodToUse && PRESET_PERIODS.includes(periodToUse as any);
    const hasCustomRange = startDate && endDate;

    if (hasCustomRange) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (start > end) {
        setDateRangeError(
          "Start date must be before or equal to end date"
        );
        return;
      }
      setDateRangeError(null);
      navigateWithParams(
        selectedAccount,
        isPreset ? periodToUse : undefined,
        start,
        end
      );
      return;
    }

    if (isPreset) {
      const range = getDateRangeForPeriod(periodToUse!);
      if (range) {
        setDateRangeError(null);
        navigateWithParams(
          selectedAccount,
          periodToUse!,
          range.startDate,
          range.endDate
        );
        return;
      }
    }

    setDateRangeError(
      "Please select a period (Current Month, Last Month, 3 Months, 6 Months, or Current Year) or choose a custom date range using Start Date and End Date."
    );
  }

  function setPeriodAndDates(period: string) {
    setSelectedPeriod(period);
    const range = getDateRangeForPeriod(period);
    if (range) {
      setValue("startDate", range.startDate);
      setValue("endDate", range.endDate);
    }
  }

  return {
    selectedAccount,
    setSelectedAccount,
    open,
    setOpen,
    selectedPeriod,
    setSelectedPeriod,
    setPeriodAndDates,
    methods,
    startDate,
    endDate,
    accountError,
    dateRangeError,
    handleNavigateToView,
    handleGenerateStatement,
  };
};

export default useStatements;
