"use client";

import {
  CustomModal,
  CustomSwitch,
  FormProvider,
  RHFTextField,
  SearchableSelect,
  UsdcIcon,
  UsdtIcon,
} from "@root/components";
import type { CryptoNetworkFeesFormValues, CryptoNetworkFeesPropsI } from "./crypto-network-fees.interface";
import { Box, Grid2, Typography } from "@mui/material";
import { useForm } from "react-hook-form";



const FEE_PROFILE_OPTIONS = [
  { _id: "1", label: "Fee Profile 1" },
  { _id: "2", label: "Fee Profile 2" },
  { _id: "3", label: "Fee Profile 3" },
];

const FEE_MIN_VALUE = 0;
const FEE_NON_NEGATIVE_RULES = {
  min: { value: FEE_MIN_VALUE, message: "Cannot be negative" },
};

const CryptoNetworkFees = (props: CryptoNetworkFeesPropsI) => {
  const { open, onClose } = props;

  const methods = useForm<CryptoNetworkFeesFormValues>({
    defaultValues: {
      feeProfile: null,
      usdtFees: false,
      usdcFees: false,
      usdtBaseFee: "0.00",
      usdtPercentageFee: "0.00",
      usdtMinimumFee: "0.00",
      usdtMaximumFee: "0.00",
      usdcBaseFee: "0.00",
      usdcPercentageFee: "0.00",
      usdcMinimumFee: "0.00",
      usdcMaximumFee: "0.00",
    },
  });

  const { handleSubmit, watch } = methods;
  const usdcFees = watch("usdcFees");
  const usdtFees = watch("usdtFees");

  const validateFeeNonNegative = (
    value: string,
    fieldName: keyof CryptoNetworkFeesFormValues
  ): boolean => {
    const num = Number(value);
    if (Number.isFinite(num) && num < FEE_MIN_VALUE) {
      methods.setError(fieldName, {
        type: "min",
        message: "Cannot be negative",
      });
      return false;
    }
    return true;
  };

  const onSubmit = (values: CryptoNetworkFeesFormValues) => {
    const { usdcFees: applyUsdcFees, usdtFees: applyUsdtFees } = values;

    methods.clearErrors();
    if (applyUsdtFees) {
      if (
        !validateFeeNonNegative(values.usdtBaseFee, "usdtBaseFee") ||
        !validateFeeNonNegative(values.usdtPercentageFee, "usdtPercentageFee") ||
        !validateFeeNonNegative(values.usdtMinimumFee, "usdtMinimumFee") ||
        !validateFeeNonNegative(values.usdtMaximumFee, "usdtMaximumFee")
      ) {
        return;
      }
    }
    if (applyUsdcFees) {
      if (
        !validateFeeNonNegative(values.usdcBaseFee, "usdcBaseFee") ||
        !validateFeeNonNegative(values.usdcPercentageFee, "usdcPercentageFee") ||
        !validateFeeNonNegative(values.usdcMinimumFee, "usdcMinimumFee") ||
        !validateFeeNonNegative(values.usdcMaximumFee, "usdcMaximumFee")
      ) {
        return;
      }
    }

    const payload: Record<string, unknown> = {
      feeProfile: values.feeProfile,
      usdcFees: applyUsdcFees,
      usdtFees: applyUsdtFees,
    };

    if (applyUsdtFees) {
      payload.usdtBaseFee = values.usdtBaseFee;
      payload.usdtPercentageFee = values.usdtPercentageFee;
      payload.usdtMinimumFee = values.usdtMinimumFee;
      payload.usdtMaximumFee = values.usdtMaximumFee;
    }

    if (applyUsdcFees) {
      payload.usdcBaseFee = values.usdcBaseFee;
      payload.usdcPercentageFee = values.usdcPercentageFee;
      payload.usdcMinimumFee = values.usdcMinimumFee;
      payload.usdcMaximumFee = values.usdcMaximumFee;
    }

    // eslint-disable-next-line no-console -- log form values for debugging
    console.log("Crypto network fee values:", payload);
    // TODO: integrate with API
    onClose();
    methods.reset();
  };

  const handleCancel = () => {
    methods.reset();
    onClose();
  };

  const renderFeeFields = (
    baseName: string,
    percentageName: string,
    minName: string,
    maxName: string
  ) => (
    <Grid2 container spacing={2} sx={{ mt: 1 }}>
      <Grid2 size={{ xs: 6 }}>
        <RHFTextField
          name={baseName}
          label="Base Fee"
          type="number"
          placeholder="0.00"
          rules={FEE_NON_NEGATIVE_RULES}
          inputProps={{ min: FEE_MIN_VALUE }}
        />
      </Grid2>
      <Grid2 size={{ xs: 6 }}>
        <RHFTextField
          name={percentageName}
          label="Percentage Fee"
          type="number"
          placeholder="0.00"
          rules={FEE_NON_NEGATIVE_RULES}
          inputProps={{ min: FEE_MIN_VALUE }}
        />
      </Grid2>
      <Grid2 size={{ xs: 6 }}>
        <RHFTextField
          name={minName}
          label="Minimum Fee"
          type="number"
          placeholder="0.00"
          rules={FEE_NON_NEGATIVE_RULES}
          inputProps={{ min: FEE_MIN_VALUE }}
        />
      </Grid2>
      <Grid2 size={{ xs: 6 }}>
        <RHFTextField
          name={maxName}
          label="Maximum Fee"
          type="number"
          placeholder="0.00"
          rules={FEE_NON_NEGATIVE_RULES}
          inputProps={{ min: FEE_MIN_VALUE }}
        />
      </Grid2>
    </Grid2>
  );

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Crypto Network Fee"
      size="small"
      acceptText="Save"
      rejectText="Cancel"
      onAccept={() => methods.handleSubmit(onSubmit)()}
      onReject={handleCancel}
      acceptButtonProps={{ color: "primary" }}
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Grid2 container spacing={3}>
          {/* Fee Profile */}
          <Grid2 size={{ xs: 12 }}>
            <SearchableSelect
              name="feeProfile"
              label="Fee Profile"
              placeholder="Select"
              options={FEE_PROFILE_OPTIONS}
              getOptionLabel={(option) => option?.label ?? ""}
            />
          </Grid2>

          {/* USDT section */}
          <Grid2 size={{ xs: 12 }}>
            <Box
              sx={{
                padding: "12px 16px",
                borderRadius: "14px",
                border: 1,
                borderColor: "grayscale.300",
              }}
            >
              <Box display="flex" alignItems="center" gap={1} mb={1.5}>
                <UsdtIcon width="24px" height="24px" />
                <Typography variant="textLgMedium">USDT</Typography>
              </Box>
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography variant="textSm" color="grayscale.600">
                  Apply Fees
                </Typography>
                <CustomSwitch name="usdtFees" />
              </Box>
              {usdtFees &&
                renderFeeFields(
                  "usdtBaseFee",
                  "usdtPercentageFee",
                  "usdtMinimumFee",
                  "usdtMaximumFee"
                )}
            </Box>
          </Grid2>

          {/* USDC section */}
          <Grid2 size={{ xs: 12 }} mb="24px">
            <Box
              sx={{
                padding: "12px 16px",
                borderRadius: "14px",
                border: 1,
                borderColor: "grayscale.300",
              }}
            >
              <Box display="flex" alignItems="center" gap={1} mb={1.5}>
                <UsdcIcon width="24px" height="24px" />
                <Typography variant="textLgMedium">USDC</Typography>
              </Box>
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography variant="textSm" color="grayscale.600">
                  Apply Fees
                </Typography>
                <CustomSwitch name="usdcFees" />
              </Box>
              {usdcFees &&
                renderFeeFields(
                  "usdcBaseFee",
                  "usdcPercentageFee",
                  "usdcMinimumFee",
                  "usdcMaximumFee"
                )}
            </Box>
          </Grid2>
        </Grid2>
      </FormProvider>
    </CustomModal>
  );
};

export default CryptoNetworkFees;
