import { Alert, Grid2 } from "@mui/material";
import { CustomModal, FormProvider, RHFTextField } from "@root/components";
// import { REQUEST_CRYPTO_WALLETS_NETWORKS_DATA } from "./request-crypto-wallet.data";
import type { RequestCryptoWalletsFormValues, RequestCryptoWalletsPropsI } from "./request-crypto-wallets.interface";
import { useForm } from "react-hook-form";
import { useSelector } from "@root/store";
import type { RootState } from "@root/store";
import { useRequestPostCryptoWalletMutation } from "@root/services/app/accounts-crypto-api/accounts-crypto-api";
import toast from "react-hot-toast";

const RequestCryptoWallets = (props: RequestCryptoWalletsPropsI) => {
  const { open, onClose } = props;

  const user = useSelector((state: RootState) => state.auth.user);
  const companyId = user?.companyId ?? (user as any)?.company?.id ?? "";

  const [requestPostCryptoWallet, { isLoading }] = useRequestPostCryptoWalletMutation();

  const methods = useForm<RequestCryptoWalletsFormValues>({
    defaultValues: {
      notes: "",
    },
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = async (values: RequestCryptoWalletsFormValues) => {
    if (!companyId) {
      toast.error("Company context not found");
      return;
    }

    const reason = values.notes?.trim();

    if (!reason) {
      toast.error("Please enter a reason for this request");
      return;
    }

    try {
      const response = await requestPostCryptoWallet({
        companyId,
        reason,
      }).unwrap();

      toast.success(
        (response as any)?.message ?? "Crypto wallet request submitted successfully"
      );

      onClose();
      reset();
    } catch (error: any) {
      toast.error(
        error?.data?.message ??
        error?.message ??
        "Failed to submit crypto wallet request"
      );
    }
  };

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Request Crypto Wallet"
      acceptText="Submit"
      onAccept={handleSubmit(onSubmit)}
      acceptButtonProps={{ color: "primary" }}
      isLoading={isLoading}
      size="small"
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Grid2 container spacing={3}>
          <Grid2 size={{ xs: 12 }} mb="16px">
            <RHFTextField
              name="notes"
              label="Notes/Reason"
              multiline
              rows={3}
              placeholder="Enter message"
            />

            <Alert severity="info" sx={{ mt: "16px" }}>
              Your wallet request will be reviewed by an administrator. Once approved, wallets will be generated on two networks—ERC20 and TRC20—each with two coins: USDT and USDC.
            </Alert>
          </Grid2>
        </Grid2>
      </FormProvider>
    </CustomModal>
  );
};

export default RequestCryptoWallets
