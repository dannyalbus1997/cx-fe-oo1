"use client";

import {
  BoxLayout,
  ChipStatus,
  CommonCircularProgress,
  ContainerGridLayout,
  CustomLoadingButton,
  CustomTypography,
  FormProvider,
  ItemGridLayout,
  SearchableSelect,
  SwitchField,
} from "@root/components";
import {
  formatFeeAppliedDate,
  statusLabel,
  statusType,
  useAccountFee,
  type FeePlanItemOption,
} from "./use-account-fee";

interface AccountFeeTabProps {
  accountId?: string | null;
}

function AccountFeeTab({ accountId }: AccountFeeTabProps) {
  const {
    methods,
    applyFees,
    isApplied,
    feePlanOptions,
    displayFeeAmount,
    displayCurrency,
    feePlanName,
    intgFeeStatus,
    feeDeductedAt,
    handleToggleChange,
    handleApplyChanges,
    handleCancel,
    isLoading,
    isUpdating,
  } = useAccountFee({ accountId });

  if (!accountId) {
    return (
      <ContainerGridLayout
        spacing={2}
        customStyles={{ padding: "30px", pt: 0 }}
      >
        <ItemGridLayout xs={12}>
          <CustomTypography variant="body2" color="text.secondary">
            Account is required to load account fee.
          </CustomTypography>
        </ItemGridLayout>
      </ContainerGridLayout>
    );
  }

  if (isLoading) {
    return (
      <BoxLayout
        customStyles={{ display: "flex", justifyContent: "center", py: 4 }}
      >
        <CommonCircularProgress size={40} />
      </BoxLayout>
    );
  }

  return (
    <FormProvider methods={methods}>
      <ContainerGridLayout
        spacing={2}
        customStyles={{ padding: "30px", pt: 0 }}
      >
        <ItemGridLayout xs={12} sm={6}>
          <BoxLayout
            customStyles={{
              backgroundColor: "white",
              borderRadius: "16px",
              p: 1.5,
              border: "1px solid",
              borderColor: "grayscale.300",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <CustomTypography variant="textLgMedium" color="grayscale.900">
              {isApplied
                ? "Account Creation Fee"
                : "Update Account Creation Fee"}
            </CustomTypography>

            {!isApplied && (
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <CustomTypography variant="textSm" color="grayscale.400">
                  Apply Fees
                </CustomTypography>
                <SwitchField
                  checked={applyFees}
                  onChange={handleToggleChange}
                  disabled={isUpdating}
                />
              </BoxLayout>
            )}

            {isApplied && (
              <BoxLayout
                customStyles={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.400">
                    Fee Plan Name
                  </CustomTypography>
                  <CustomTypography variant="textSmMedium" color="text.primary">
                    {feePlanName}
                  </CustomTypography>
                </BoxLayout>

                <BoxLayout
                  customStyles={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.400">
                    Account Creation Fee
                  </CustomTypography>
                  <CustomTypography variant="textSmMedium" color="text.primary">
                    {displayCurrency
                      ? `${displayFeeAmount} ${displayCurrency}`
                      : `${displayFeeAmount} €`}
                  </CustomTypography>
                </BoxLayout>

                <BoxLayout
                  customStyles={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.400">
                    Status
                  </CustomTypography>
                  <ChipStatus
                    label={statusLabel(intgFeeStatus)}
                    type={statusType(intgFeeStatus)}
                    size="small"
                    sx={{
                      backgroundColor:
                        statusType(intgFeeStatus) === "success"
                          ? "success.100"
                          : statusType(intgFeeStatus) === "warning"
                            ? "warning.100"
                            : "grayscale.100",
                      color:
                        statusType(intgFeeStatus) === "success"
                          ? "success.600"
                          : statusType(intgFeeStatus) === "warning"
                            ? "warning.600"
                            : "grayscale.600",
                      borderRadius: "12px",
                      padding: "4px 12px",
                      height: "42px",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  />
                </BoxLayout>

                <BoxLayout
                  customStyles={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.400">
                    Fee Applied Date
                  </CustomTypography>
                  <CustomTypography variant="textSmMedium" color="text.primary">
                    {formatFeeAppliedDate(feeDeductedAt)}
                  </CustomTypography>
                </BoxLayout>
              </BoxLayout>
            )}

            {applyFees && !isApplied && (
              <BoxLayout
                customStyles={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <BoxLayout>
                  <CustomTypography
                    variant="textSmMedium"
                    color="primary.dark"
                    customStyles={{ mb: 1 }}
                  >
                    Fee Plan (Currency – Amount)
                  </CustomTypography>
                  <SearchableSelect
                    name="feePlanItem"
                    label=""
                    options={feePlanOptions}
                    getOptionLabel={(option: FeePlanItemOption) =>
                      option?.label ?? ""
                    }
                    isOptionEqualToValue={(
                      option: FeePlanItemOption,
                      value: FeePlanItemOption,
                    ) =>
                      option?.value?.currencyCode ===
                        value?.value?.currencyCode &&
                      option?.value?.feeAmount === value?.value?.feeAmount
                    }
                    size="small"
                  />
                </BoxLayout>

                <BoxLayout
                  customStyles={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.400">
                    Account Creation Fee
                  </CustomTypography>
                  <CustomTypography variant="textSmMedium" color="text.primary">
                    {displayCurrency
                      ? `${displayFeeAmount} ${displayCurrency}`
                      : `${displayFeeAmount} €`}
                  </CustomTypography>
                </BoxLayout>

                <BoxLayout
                  customStyles={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.400">
                    Status
                  </CustomTypography>
                  <ChipStatus
                    label={statusLabel(intgFeeStatus)}
                    type={statusType(intgFeeStatus)}
                    size="small"
                    sx={{
                      backgroundColor:
                        statusType(intgFeeStatus) === "warning"
                          ? "warning.100"
                          : "grayscale.100",
                      color:
                        statusType(intgFeeStatus) === "warning"
                          ? "warning.600"
                          : "grayscale.600",
                      borderRadius: "12px",
                      padding: "4px 12px",
                      height: "42px",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  />
                </BoxLayout>

                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 2,
                  }}
                >
                  <CustomLoadingButton
                    onClick={handleCancel}
                    disabled={isUpdating}
                    variant="outlined"
                  >
                    Cancel
                  </CustomLoadingButton>
                  <CustomLoadingButton
                    variant="contained"
                    size="small"
                    onClick={handleApplyChanges}
                    disabled={isUpdating}
                  >
                    {isUpdating ? "Applying..." : "Apply Changes"}
                  </CustomLoadingButton>
                </BoxLayout>
              </BoxLayout>
            )}
          </BoxLayout>
        </ItemGridLayout>
      </ContainerGridLayout>
    </FormProvider>
  );
}

export default AccountFeeTab;
