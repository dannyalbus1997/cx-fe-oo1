"use client";

import React, { useEffect, useRef } from "react";
import { Box, Typography, Grid2, Chip } from "@mui/material";
import { HorizontalTabs, SwitchField } from "@root/components";
import useAccDetails from "./use-details";
import { TABS_ARRAY, type AccountInfoItem } from "./details.data";
import {
  useGetOpenPaydAccountByIdQuery,
  useUpdateOpenPaydAccountMutation,
} from "@root/services/app/openpayd/openpayd-api";
import {
  AccountDetailsTab as AccountDetailsTabContent,
  TransactionLimitsTab,
  TransactionFeesTab,
  MonthlyFeesTab,
  DownloadStatementTab,
  AccountFeeTab,
  DebitTab,
  CreditTab,
} from "./tabs";

interface DetailsTabProps {
  currency: "EUR" | "GBP";
  accountId?: string | null;
}

function DetailsTab({ currency, accountId }: DetailsTabProps) {
  const {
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
  } = useAccDetails();

  const { data: accountResp, refetch } = useGetOpenPaydAccountByIdQuery(
    { id: accountId as string },
    { skip: !accountId },
  );

  const [updateAccount, { isLoading: isUpdating }] =
    useUpdateOpenPaydAccountMutation();

  const account = accountResp?.data;
  const availableLabel = `${account?.availableBalanceCurrencyCode ?? currency} ${
    account?.availableBalanceValue ?? "0.00"
  }`;

  const accountInfo: AccountInfoItem[] = [
    {
      label: "Account Number",
      value: account?.bankAccountNumber ?? "N/A",
    },
    {
      label: "Account Holder",
      value: account?.bankAccountHolderName ?? account?.company?.name ?? "—",
    },
    {
      label: "Iban",
      value: account?.iban ?? "—",
    },
    {
      label: "Sort Code",
      value: account?.routingCodeValue ?? "N/A",
    },
    {
      label: "Swift / BIC",
      value: account?.bic ?? "—",
    },
    {
      label: "Service Provider",
      value: account?.serviceProvider?.name ?? "—",
    },
  ];

  const statusInitializedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!account || !accountId) return;

    if (statusInitializedRef.current !== accountId) {
      statusInitializedRef.current = accountId;
      handleAllowDepositsChange(!!account.allowDeposit);
      handleAllowWithdrawalsChange(!!account.allowWithdrawal);
      const active =
        typeof account.isActive === "boolean"
          ? account.isActive
          : String(account.status ?? "").toLowerCase() === "active";
      handleActiveChange(!!active);
    }
  }, [
    account,
    accountId,
    handleAllowDepositsChange,
    handleAllowWithdrawalsChange,
    handleActiveChange,
  ]);

  const handleUpdateStatus = async () => {
    if (!accountId) return;
    try {
      await updateAccount({
        id: accountId,
        body: {
          allowDeposit: allowDeposits,
          allowWithdrawal: allowWithdrawals,
        },
      }).unwrap();
      void refetch();
    } catch {}
  };

  return (
    <Box sx={{ backgroundColor: "white", borderRadius: "16px" }}>
      <Box p={3}>
        <Grid2 container spacing={2} alignItems="center">
          <Grid2 size={{ xs: 12, md: 6 }}>
            <Typography
              component="div"
              variant="xsBold"
              color="grayscale.950"
              sx={{ mb: 1 }}
            >
              {currency}{" "}
              <span
                color="#6C7278"
                style={{ fontWeight: 400, fontSize: "16px" }}
              >
                {account?.internalAccountId ?? "—"}{" "}
                {currency === "EUR" ? "- SEPA" : "- FPS"}
              </span>
            </Typography>
            <Box display="flex" alignItems="center" gap={1} mt={1}>
              <SwitchField
                checked={isActive}
                onChange={(event) => handleActiveChange(event.target.checked)}
                label="Active"
                labelPlacement="end"
              />
            </Box>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <Box
              display="flex"
              gap={2}
              justifyContent={{ xs: "flex-start", md: "flex-end" }}
              alignItems="center"
              flexWrap="wrap"
            >
              <Typography variant="textSm" color="grayscale.500">
                Available Balance
              </Typography>
              <Chip
                label={availableLabel}
                sx={{
                  backgroundColor: "success.100",
                  color: "success.600",
                  fontWeight: 600,
                  fontSize: "16px",
                  borderRadius: "12px",
                }}
              />
              <Typography variant="textSm" color="grayscale.500">
                On hold
              </Typography>
              <Chip
                label={`${currency} 0.00`}
                sx={{
                  backgroundColor: "error.100",
                  color: "error.600",
                  fontWeight: 600,
                  fontSize: "16px",
                  borderRadius: "12px",
                }}
              />
            </Box>
          </Grid2>
        </Grid2>
      </Box>

      <Box
        sx={{
          backgroundColor: "white",
          borderRadius: "16px",
          mb: 3,
          "& .tab_wrapper .tab_root": {
            padding: "15px 30px !important",
          },
        }}
      >
        <HorizontalTabs tabsArray={TABS_ARRAY} index={0}>
          <AccountDetailsTabContent
            accountInfo={accountInfo}
            allowDeposits={allowDeposits}
            allowWithdrawals={allowWithdrawals}
            handleAllowDepositsChange={handleAllowDepositsChange}
            handleAllowWithdrawalsChange={handleAllowWithdrawalsChange}
            onUpdateStatus={handleUpdateStatus}
            isUpdating={isUpdating}
          />

          <TransactionLimitsTab
            accountId={accountId ?? undefined}
            dailyLimits={dailyLimits}
            monthlyLimits={monthlyLimits}
            yearlyLimits={yearlyLimits}
            minimumBalanceLimit={minimumBalanceLimit}
            dailyOutgoingLimit={dailyOutgoingLimit}
            monthlyOutgoingLimit={monthlyOutgoingLimit}
            yearlyOutgoingLimit={yearlyOutgoingLimit}
            minBalanceLimit={minBalanceLimit}
            minBalanceFeePerDay={minBalanceFeePerDay}
            handleDailyLimitsChange={handleDailyLimitsChange}
            handleMonthlyLimitsChange={handleMonthlyLimitsChange}
            handleYearlyLimitsChange={handleYearlyLimitsChange}
            handleMinimumBalanceLimitChange={handleMinimumBalanceLimitChange}
            handleDailyOutgoingLimitChange={handleDailyOutgoingLimitChange}
            handleMonthlyOutgoingLimitChange={handleMonthlyOutgoingLimitChange}
            handleYearlyOutgoingLimitChange={handleYearlyOutgoingLimitChange}
            handleMinBalanceLimitChange={handleMinBalanceLimitChange}
            handleMinBalanceFeePerDayChange={handleMinBalanceFeePerDayChange}
          />

          <TransactionFeesTab accountId={accountId} currency={currency} />

          <MonthlyFeesTab accountId={accountId} />

          <DownloadStatementTab accountId={accountId} />

          <AccountFeeTab accountId={accountId} />

     

  <DebitTab accountId={accountId} />

          <CreditTab accountId={accountId} />
        </HorizontalTabs>
      </Box>
    </Box>
  );
}

export default DetailsTab;
