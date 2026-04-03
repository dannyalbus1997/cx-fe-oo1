export interface TransactionLimitsTabProps {
    accountId?: string;
    dailyLimits: boolean;
    monthlyLimits: boolean;
    yearlyLimits: boolean;
    minimumBalanceLimit: boolean;
    dailyOutgoingLimit: string;
    monthlyOutgoingLimit: string;
    yearlyOutgoingLimit: string;
    minBalanceLimit: string;
    minBalanceFeePerDay: string;
    handleDailyLimitsChange: (checked: boolean) => void;
    handleMonthlyLimitsChange: (checked: boolean) => void;
    handleYearlyLimitsChange: (checked: boolean) => void;
    handleMinimumBalanceLimitChange: (checked: boolean) => void;
    handleDailyOutgoingLimitChange: (value: string | number) => void;
    handleMonthlyOutgoingLimitChange: (value: string | number) => void;
    handleYearlyOutgoingLimitChange: (value: string | number) => void;
    handleMinBalanceLimitChange: (value: string | number) => void;
    handleMinBalanceFeePerDayChange: (value: string | number) => void;
  }
  