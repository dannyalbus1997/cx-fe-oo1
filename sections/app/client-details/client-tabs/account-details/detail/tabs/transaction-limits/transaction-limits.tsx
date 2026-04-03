"use client";

import { Button } from "@mui/material";
import {
  BoxLayout,
  CommonTextField,
  ContainerGridLayout,
  CustomTypography,
  ItemGridLayout,
  SwitchField,
} from "@root/components";
import type { TransactionLimitsTabProps } from "./transaction.interface";
import { useTransactionLimits } from "./use-transaction-limits";

function TransactionLimitsTab({
  accountId,
  dailyLimits,
  monthlyLimits,
  yearlyLimits,
  minimumBalanceLimit,
  dailyOutgoingLimit,
  monthlyOutgoingLimit,
  yearlyOutgoingLimit,
  minBalanceLimit,
  minBalanceFeePerDay,
  handleDailyLimitsChange,
  handleMonthlyLimitsChange,
  handleYearlyLimitsChange,
  handleMinimumBalanceLimitChange,
  handleDailyOutgoingLimitChange,
  handleMonthlyOutgoingLimitChange,
  handleYearlyOutgoingLimitChange,
  handleMinBalanceLimitChange,
  handleMinBalanceFeePerDayChange,
}: TransactionLimitsTabProps) {
  const {
    handleDailyLimitsToggle,
    handleMonthlyLimitsToggle,
    handleYearlyLimitsToggle,
    handleMinimumBalanceLimitToggle,
    handleUpdateAllTransactionLimits,
    isUpdatingAll,
  } = useTransactionLimits({
    accountId,
    dailyLimits,
    monthlyLimits,
    yearlyLimits,
    minimumBalanceLimit,
    dailyOutgoingLimit,
    monthlyOutgoingLimit,
    yearlyOutgoingLimit,
    minBalanceLimit,
    minBalanceFeePerDay,
    handleDailyLimitsChange,
    handleMonthlyLimitsChange,
    handleYearlyLimitsChange,
    handleMinimumBalanceLimitChange,
    handleDailyOutgoingLimitChange,
    handleMonthlyOutgoingLimitChange,
    handleYearlyOutgoingLimitChange,
    handleMinBalanceLimitChange,
    handleMinBalanceFeePerDayChange,
  });

  return (
    <BoxLayout
      customStyles={{
        backgroundColor: "white",
        borderRadius: "16px",
        p: 3,
        pt: 1,
      }}
    >
      <BoxLayout
        customStyles={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <CustomTypography variant="textLgMedium" color="grayscale.900">
          Limit Management
        </CustomTypography>
        <Button
          variant="contained"
          size="small"
          disabled={!accountId || isUpdatingAll}
          onClick={handleUpdateAllTransactionLimits}
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 500,
            backgroundColor: "grayscale.900",
            "&:hover": {
              backgroundColor: "grayscale.800",
            },
          }}
        >
          {isUpdatingAll ? "Updating…" : "Update Transaction Limits"}
        </Button>
      </BoxLayout>
      <ContainerGridLayout spacing={2}>
        <ItemGridLayout xs={12} sm={6} md={3}>
          <BoxLayout
            customStyles={{
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "16px",
              p: 1.5,
              backgroundColor: "white",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <BoxLayout>
              <CustomTypography
                variant="textLgMedium"
                color="grayscale.900"
                customStyles={{ mb: 1 }}
              >
                Daily Limits
              </CustomTypography>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 1,
                }}
              >
                <CustomTypography variant="textSm" color="text.secondary">
                  Enable Daily Limits
                </CustomTypography>
                <SwitchField
                  checked={dailyLimits}
                  onChange={(event) =>
                    handleDailyLimitsToggle(event.target.checked)
                  }
                />
              </BoxLayout>
            </BoxLayout>

            {dailyLimits && (
              <BoxLayout
                customStyles={{
                  mt: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <ContainerGridLayout spacing={1}>
                  <ItemGridLayout xs={12}>
                    <CommonTextField
                      label="Daily outgoing limit"
                      value={dailyOutgoingLimit}
                      onChangeHandler={handleDailyOutgoingLimitChange}
                      size="small"
                      type="number"
                      placeholder="EUR 0"
                      inputProps={{ inputMode: "numeric" }}
                    />
                  </ItemGridLayout>
                </ContainerGridLayout>
              </BoxLayout>
            )}
          </BoxLayout>
        </ItemGridLayout>

        <ItemGridLayout xs={12} sm={6} md={3}>
          <BoxLayout
            customStyles={{
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "16px",
              p: 1.5,
              backgroundColor: "white",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <BoxLayout>
              <CustomTypography
                variant="textLgMedium"
                color="grayscale.900"
                customStyles={{ mb: 1 }}
              >
                Monthly Limits
              </CustomTypography>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 1,
                }}
              >
                <CustomTypography variant="textSm" color="text.secondary">
                  Enable Monthly Limits
                </CustomTypography>
                <SwitchField
                  checked={monthlyLimits}
                  onChange={(event) =>
                    handleMonthlyLimitsToggle(event.target.checked)
                  }
                />
              </BoxLayout>
            </BoxLayout>

            {monthlyLimits && (
              <BoxLayout
                customStyles={{
                  mt: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <ContainerGridLayout spacing={1}>
                  <ItemGridLayout xs={12}>
                    <CommonTextField
                      label="Monthly outgoing limit"
                      value={monthlyOutgoingLimit}
                      onChangeHandler={handleMonthlyOutgoingLimitChange}
                      size="small"
                      type="number"
                      placeholder="EUR 0"
                      inputProps={{ inputMode: "numeric" }}
                    />
                  </ItemGridLayout>
                </ContainerGridLayout>
              </BoxLayout>
            )}
          </BoxLayout>
        </ItemGridLayout>

        <ItemGridLayout xs={12} sm={6} md={3}>
          <BoxLayout
            customStyles={{
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "16px",
              p: 1.5,
              backgroundColor: "white",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <BoxLayout>
              <CustomTypography
                variant="textLgMedium"
                color="grayscale.900"
                customStyles={{ mb: 1 }}
              >
                Yearly Limits
              </CustomTypography>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 1,
                }}
              >
                <CustomTypography variant="textSm" color="text.secondary">
                  Enable Yearly Limits
                </CustomTypography>
                <SwitchField
                  checked={yearlyLimits}
                  onChange={(event) =>
                    handleYearlyLimitsToggle(event.target.checked)
                  }
                />
              </BoxLayout>
            </BoxLayout>

            {yearlyLimits && (
              <BoxLayout
                customStyles={{
                  mt: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <ContainerGridLayout spacing={1}>
                  <ItemGridLayout xs={12}>
                    <CommonTextField
                      label="Yearly outgoing limit"
                      value={yearlyOutgoingLimit}
                      onChangeHandler={handleYearlyOutgoingLimitChange}
                      size="small"
                      type="number"
                      placeholder="EUR 0"
                      inputProps={{ inputMode: "numeric" }}
                    />
                  </ItemGridLayout>
                </ContainerGridLayout>
              </BoxLayout>
            )}
          </BoxLayout>
        </ItemGridLayout>

        <ItemGridLayout xs={12} sm={6} md={3}>
          <BoxLayout
            customStyles={{
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "16px",
              p: 1.5,
              backgroundColor: "white",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <BoxLayout>
              <CustomTypography
                variant="textLgMedium"
                color="grayscale.900"
                customStyles={{ mb: 1 }}
              >
                Minimum Balance Limit
              </CustomTypography>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 1,
                }}
              >
                <CustomTypography variant="textSm" color="text.secondary">
                  Apply minimum balance limit
                </CustomTypography>
                <SwitchField
                  checked={minimumBalanceLimit}
                  onChange={(event) =>
                    handleMinimumBalanceLimitToggle(event.target.checked)
                  }
                />
              </BoxLayout>
            </BoxLayout>

            {minimumBalanceLimit && (
              <BoxLayout
                customStyles={{
                  mt: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <ContainerGridLayout spacing={1}>
                  <ItemGridLayout xs={12}>
                    <CommonTextField
                      label="Min balance limit"
                      value={minBalanceLimit}
                      onChangeHandler={handleMinBalanceLimitChange}
                      size="small"
                      type="number"
                      placeholder="EUR 0"
                      inputProps={{ inputMode: "numeric" }}
                    />
                  </ItemGridLayout>
                  <ItemGridLayout xs={12}>
                    <CommonTextField
                      label="Min balance fee per day"
                      value={minBalanceFeePerDay}
                      onChangeHandler={handleMinBalanceFeePerDayChange}
                      size="small"
                      type="number"
                      placeholder="EUR 0"
                      inputProps={{ inputMode: "numeric" }}
                    />
                  </ItemGridLayout>
                </ContainerGridLayout>
              </BoxLayout>
            )}
          </BoxLayout>
        </ItemGridLayout>
      </ContainerGridLayout>
    </BoxLayout>
  );
}

export default TransactionLimitsTab;
