"use client";

import { useState } from "react";

const useAccDetails = () => {
  // Account Status states
  const [isActive, setIsActive] = useState(true);
  const [allowDeposits, setAllowDeposits] = useState(false);
  const [allowWithdrawals, setAllowWithdrawals] = useState(false);

  // Transaction Limits states
  const [dailyLimits, setDailyLimits] = useState(false);
  const [monthlyLimits, setMonthlyLimits] = useState(false);
  const [yearlyLimits, setYearlyLimits] = useState(false);
  const [minimumBalanceLimit, setMinimumBalanceLimit] = useState(false);

  // Transaction Limits input values
  const [dailyOutgoingLimit, setDailyOutgoingLimit] = useState("EUR 0");
  const [monthlyOutgoingLimit, setMonthlyOutgoingLimit] = useState("EUR 0");
  const [yearlyOutgoingLimit, setYearlyOutgoingLimit] = useState("EUR 0");
  const [minBalanceLimit, setMinBalanceLimit] = useState("EUR 0");
  const [minBalanceFeePerDay, setMinBalanceFeePerDay] = useState("EUR 0");

  // Handlers
  const handleActiveChange = (checked: boolean) => {
    setIsActive(checked);
  };

  const handleAllowDepositsChange = (checked: boolean) => {
    setAllowDeposits(checked);
  };

  const handleAllowWithdrawalsChange = (checked: boolean) => {
    setAllowWithdrawals(checked);
  };

  const handleDailyLimitsChange = (checked: boolean) => {
    setDailyLimits(checked);
  };

  const handleMonthlyLimitsChange = (checked: boolean) => {
    setMonthlyLimits(checked);
  };

  const handleYearlyLimitsChange = (checked: boolean) => {
    setYearlyLimits(checked);
  };

  const handleMinimumBalanceLimitChange = (checked: boolean) => {
    setMinimumBalanceLimit(checked);
  };

  const handleDailyOutgoingLimitChange = (value: string | number) => {
    setDailyOutgoingLimit(value as string);
  };

  const handleMonthlyOutgoingLimitChange = (value: string | number) => {
    setMonthlyOutgoingLimit(value as string);
  };

  const handleYearlyOutgoingLimitChange = (value: string | number) => {
    setYearlyOutgoingLimit(value as string);
  };

  const handleMinBalanceLimitChange = (value: string | number) => {
    setMinBalanceLimit(value as string);
  };

  const handleMinBalanceFeePerDayChange = (value: string | number) => {
    setMinBalanceFeePerDay(value as string);
  };

  const handleMinimumBalanceLimitCancel = () => {
    setMinimumBalanceLimit(false);
  };

  return {
    // States
    isActive,
    allowDeposits,
    allowWithdrawals,
    dailyLimits,
    monthlyLimits,
    yearlyLimits,
    minimumBalanceLimit,
    dailyOutgoingLimit,
    monthlyOutgoingLimit,
    yearlyOutgoingLimit,
    minBalanceLimit,
    minBalanceFeePerDay,
    // Handlers
    handleActiveChange,
    handleAllowDepositsChange,
    handleAllowWithdrawalsChange,
    handleDailyLimitsChange,
    handleMonthlyLimitsChange,
    handleYearlyLimitsChange,
    handleMinimumBalanceLimitChange,
    handleDailyOutgoingLimitChange,
    handleMonthlyOutgoingLimitChange,
    handleYearlyOutgoingLimitChange,
    handleMinBalanceLimitChange,
    handleMinBalanceFeePerDayChange,
    handleMinimumBalanceLimitCancel,
  };
};

export default useAccDetails;
