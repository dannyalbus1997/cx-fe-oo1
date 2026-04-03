"use client";

import { Box, Grid2, Typography } from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
  UsdcIcon,
  UsdtIcon,
} from "@root/components";
import type { OperationsWalletPropsI } from "./opertaions-wallet.interface";
import { useForm, Controller } from "react-hook-form";

const CURRENCY_USDC = "USDC";
const CURRENCY_USDT = "USDT";

type WithdrawFormValues = {
  currency: string;
  amount: string;
  description: string;
};

const OperationsWallet = (props: OperationsWalletPropsI) => {
  const { open, onClose } = props;

  const methods = useForm<WithdrawFormValues>({
    defaultValues: {
      currency: CURRENCY_USDC,
      amount: "",
      description: "",
    },
  });

  const { handleSubmit, control } = methods;

  const onSubmit = (values: WithdrawFormValues) => {
    // eslint-disable-next-line no-console -- log form values for debugging
    console.log("Withdraw form values:", values);
    // TODO: integrate with API
    onClose();
    methods.reset();
  };

  const handleCancel = () => {
    methods.reset();
    onClose();
  };

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Withdraw To Operation Wallet"
      size="small"
      acceptText="Submit"
      rejectText="Cancel"
      onAccept={() => methods.handleSubmit(onSubmit)()}
      onReject={handleCancel}
      acceptButtonProps={{ color: "primary" }}
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Grid2 container spacing={3}>
          <Grid2 size={{ xs: 12 }}>
            <Controller
              name="currency"
              control={control}
              render={({ field: { value, onChange } }) => (
                <Box
                  display="flex"
                  gap={1}
                  flexDirection={{ xs: "column", sm: "row" }}
                >
                  <Box
                    onClick={() => onChange(CURRENCY_USDC)}
                    sx={{
                      p: 1.5,
                      border: 1,
                      borderRadius: 1.5,
                      borderColor:
                        value === CURRENCY_USDC
                          ? "primary.main"
                          : "grayscale.300",
                      cursor: "pointer",
                      width: {xs:"100", sm:"50%"},
                    }}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >

                      <Box display="flex" alignItems="center" gap={1.5}>

                        <UsdcIcon width="32px" height="32px" />
                        <Typography variant="body1" fontWeight={600}>
                          USDC
                        </Typography>
                      </Box>

                      <Box
                      >
                        {value === CURRENCY_USDC ? (
                          <CheckCircleRoundedIcon
                            sx={{ color: "primary.main", fontSize: 28 }}
                          />
                        ) : (
                          <RadioButtonUncheckedRoundedIcon
                            sx={{ color: "grayscale.400", fontSize: 28 }}
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>
                  
                  <Box
                    onClick={() => onChange(CURRENCY_USDT)}
                    sx={{
                      p: 1.5,
                      border: 1,
                      borderRadius: 1.5,
                      borderColor:
                        value === CURRENCY_USDT
                          ? "primary.main"
                          : "grayscale.300",
                      cursor: "pointer",
                      width: {xs:"100", sm:"50%"},
                    }}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >

                      <Box display="flex" alignItems="center" gap={1.5}>
                        <UsdtIcon width="32px" height="32px" />
                        <Typography variant="body1" fontWeight={600}>
                          USDT
                        </Typography>
                      </Box>

                      <Box
                      >
                        {value === CURRENCY_USDT ? (
                          <CheckCircleRoundedIcon
                            sx={{ color: "primary.main", fontSize: 28 }}
                          />
                        ) : (
                          <RadioButtonUncheckedRoundedIcon
                            sx={{ color: "grayscale.400", fontSize: 28 }}
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              )}
            />
          </Grid2>

          <Grid2 size={{ xs: 12 }}>
            <RHFTextField
              name="amount"
              label="Amount"
              placeholder="Enter Amount"
              type="number"
            />
          </Grid2>

          <Grid2 size={{ xs: 12 }} mb="16px">
            <RHFTextField
              name="description"
              label="Description"
              multiline
              rows={3}
              placeholder="Enter reason"
            />
          </Grid2>
        </Grid2>
      </FormProvider>
    </CustomModal>
  );
};

export default OperationsWallet;
