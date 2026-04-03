import { Box, Typography } from "@mui/material";
import { CustomModal } from "@root/components";
import { SETUP_WALLETS_NETWORKS_DATA } from "./setup-wallets.data";
import type { SetupWalletsPropsI } from "./setup-wallets.interface";
import { usePostCryptoWalletMutation } from "@root/services/app/crypto-wallets/crypto-wallets-api";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

const SetupWallets = (props: SetupWalletsPropsI) => {
  const { open, onClose } = props;

  const searchParams = useSearchParams();
  const companyId = searchParams.get("clientId") ?? searchParams.get("companyId") ?? "";

  const [postCryptoWallet, { isLoading }] = usePostCryptoWalletMutation();

  const handleSubmit = async () => {
    if (!companyId) {
      toast.error("Company ID is required to setup wallets");
      return;
    }

    try {
      const response = await postCryptoWallet({ companyId }).unwrap();
      toast.success(
        (response as any)?.message ??
          "Wallets have been created successfully"
      );
      onClose?.();
    } catch (error: any) {
      toast.error(
        error?.data?.message ??
          "Failed to create wallets. Please try again."
      );
    }
  };

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Setup Wallets"
      acceptText="Submit"
      onAccept={handleSubmit}
      acceptButtonProps={{ color: "primary" }}
      isLoading={isLoading}
      size="small"
    >
      <Box mb="16px">
        <Typography variant="textMd" color="grayscale.500">
          You are about to generate new digital asset accounts for this client.
          These addresses will be linked to your master wallet and are ready to
          send, receive, and manage transactions immediately upon creation.
        </Typography>
      </Box>
      <Typography variant="textSmMedium" color="grayscale.800">
        Networks to be Created:
      </Typography>

      <Box
        display="flex"
        gap="16px"
        mb="24px"
        mt="16px"
        flexDirection={{ xs: "column", sm: "row" }}
      >
        {SETUP_WALLETS_NETWORKS_DATA.map((network) => (
          <Box
            key={network.id}
            sx={{
              width: { xs: "100%", sm: "50%" },
              backgroundColor: "grayscale.50",
              borderRadius: "18px",
              padding: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              gap="8px"
            >
              <Box
                component="img"
                src={network.icon.src}
                alt={network.label}
                sx={{ width: 42, height: 42 }}
              />
              <Typography variant="textSmMedium" color="grayscale.700">
                {network.label}
              </Typography>
              <Typography variant="textXs" color="grayscale.500">
                {network.networkLabel}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </CustomModal>
  );
};

export default SetupWallets;
