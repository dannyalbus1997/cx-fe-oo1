"use client";

import { Button, CircularProgress } from "@mui/material";
import {
  BoxLayout,
  CommonTextField,
  ContainerGridLayout,
  CustomTypography,
  ItemGridLayout,
  SwitchField,
} from "@root/components";
import { useMonthlyFees } from "./use-monthly-fees";

interface MonthlyFeesTabProps {
  accountId?: string | null;
}

function MonthlyFeesTab({ accountId }: MonthlyFeesTabProps) {
  const {
    applyFees,
    monthlyFee,
    setMonthlyFee,
    isLoading,
    error,
    isToggling,
    isUpdating,
    accountCreationDate,
    monthlyFeeChargingDate,
    currency,
    handleToggleChange,
    handleUpdate,
  } = useMonthlyFees({ accountId });

  if (isLoading) {
    return (
      <BoxLayout
        customStyles={{ display: "flex", justifyContent: "center", py: 4 }}
      >
        <CircularProgress />
      </BoxLayout>
    );
  }

  // Error state
  if (error && accountId) {
    return (
      <BoxLayout customStyles={{ p: 3 }}>
        <CustomTypography color="error">
          Failed to load monthly fee data. Please try again.
        </CustomTypography>
      </BoxLayout>
    );
  }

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
          mb: 1.5,
          flexWrap: { xs: "wrap", md: "nowrap" },
          gap: 2,
        }}
      >
        <CustomTypography variant="textLgMedium" color="grayscale.900">
          Update Account Monthly Fees - {currency}
        </CustomTypography>
        <Button
          variant="contained"
          onClick={handleUpdate}
          disabled={isUpdating || !accountId || !applyFees}
          sx={{
            minWidth: { xs: "100%", md: "150px" },
            textTransform: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 400,
            backgroundColor: "grayscale.900",
            "&:hover": {
              backgroundColor: "grayscale.800",
            },
            height: "40px",
          }}
        >
          {isUpdating ? "Updating..." : "Update Account"}
        </Button>
      </BoxLayout>

      <BoxLayout>
        <ContainerGridLayout spacing={2}>
          <ItemGridLayout
            xs={12}
            md={5}
            customStyles={{
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "16px",
              p: 1.5,
              backgroundColor: "white",
            }}
          >
            <BoxLayout>
              <CustomTypography
                variant="textLgMedium"
                color="grayscale.900"
                customStyles={{ mb: 1 }}
              >
                Monthly Fees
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
                  Apply Fees
                </CustomTypography>
                <SwitchField
                  checked={applyFees}
                  onChange={handleToggleChange}
                  disabled={isToggling || !accountId}
                />
              </BoxLayout>
            </BoxLayout>

            {applyFees && (
              <BoxLayout
                customStyles={{
                  mt: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                }}
              >
                <BoxLayout>
                  <CustomTypography
                    variant="textSmMedium"
                    color="grayscale.900"
                    customStyles={{ mb: 1 }}
                  >
                    Monthly Fees
                  </CustomTypography>
                  <CommonTextField
                    label=""
                    value={monthlyFee}
                    onChangeHandler={(value) => setMonthlyFee(value as string)}
                    placeholder={`${currency} 0`}
                    size="small"
                    type="number"
                    inputProps={{ inputMode: "numeric" }}
                  />
                </BoxLayout>

                <BoxLayout
                  customStyles={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 0.5,
                  }}
                >
                  <CustomTypography variant="textSm" color="text.secondary">
                    Account Creation Date
                  </CustomTypography>
                  <CustomTypography
                    variant="textSmMedium"
                    color="grayscale.900"
                  >
                    {accountCreationDate}
                  </CustomTypography>
                </BoxLayout>

                <BoxLayout
                  customStyles={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 0.5,
                  }}
                >
                  <CustomTypography variant="textSm" color="text.secondary">
                    Monthly Fee charging date (upcoming)
                  </CustomTypography>
                  <CustomTypography
                    variant="textSmMedium"
                    color="grayscale.900"
                  >
                    {monthlyFeeChargingDate}
                  </CustomTypography>
                </BoxLayout>
              </BoxLayout>
            )}
          </ItemGridLayout>
        </ContainerGridLayout>
      </BoxLayout>
    </BoxLayout>
  );
}

export default MonthlyFeesTab;
