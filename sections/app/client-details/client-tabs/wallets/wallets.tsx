'use client';

import { Box, Typography } from "@mui/material";
import {
  BoxLayout,
  Button,
  CommonCard,
  HorizontalTabs,
} from "@root/components";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import SetupWallets from "./models/setup-wallets/setup-wallets";
import useWallets from "./use-wallets";
import EthereumChain from "./ethereum-chain/ethereum-chain";
import TronChain from "./tron-chain/tron-chain";

const Wallets = () => {
  const {
    wallets,
    isLoading,
    openGenerateWalletModal,
    handleOpenGenerateWalletModal,
    handleCloseGenerateWalletModal,
    raw,
  } = useWallets();

  const tabsArray = [
    { name: "ERC20" },
    { name: "TRC20" },
  ];

  const hasWallets = Array.isArray(wallets) && wallets.length > 0;

  return (
    <>
      <BoxLayout>
        {raw?.companyName &&<Box mb="16px">
          <Typography
            variant="h6"
            color="grayscale.800"
            fontWeight="500"
          >
            {raw?.companyName}
          </Typography>
        </Box>}

        {!hasWallets && !isLoading && (
          <CommonCard customStyles={{ padding: "24px" }}>
            <Box
              sx={{
                border: 1,
                borderColor: "grayscale.300",
                borderRadius: "14px",
                padding: "24px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AddCircleOutlineIcon
                  sx={{
                    fontSize: "40px",
                    marginBottom: "8px",
                    marginTop: "90px",
                  }}
                />
                <Typography variant="textLg" fontWeight="600" mb="8px">
                  Create New Wallet
                </Typography>
                <Typography variant="textSm" color="grayscale.400" mb="12px">
                  Create a Wallet for system operations.
                </Typography>
                <Button
                  variant="contained"
                  size="medium"
                  color="primary"
                  sx={{ mb: "90px" }}
                  onClick={handleOpenGenerateWalletModal}
                >
                  Generate Wallet
                </Button>
              </Box>
            </Box>
          </CommonCard>
        )}

        {hasWallets && (
          <HorizontalTabs
            tabsArray={tabsArray}
            index={0}
            iconPosition="end"
          >
            <EthereumChain />
            <TronChain />
          </HorizontalTabs>
        )}

        {openGenerateWalletModal && (
          <SetupWallets
            open={openGenerateWalletModal}
            onClose={handleCloseGenerateWalletModal}
          />
        )}
      </BoxLayout>
    </>
  );
};

export default Wallets;
