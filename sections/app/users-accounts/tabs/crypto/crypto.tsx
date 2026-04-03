"use client";

import { Box, Typography } from "@mui/material";
import { Button, CommonCard, CommonSearch, PlusIcon } from "@root/components";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import React from "react";
import useCrypto, { type CryptoNetwork } from "./use-crypto";
import Erc20 from "./erc20/erc20";
import Trc20 from "./trc20/trc20";
import SetupWallets from "./request-crypto-wallet/request-crypto-wallets";
import { REQUEST_CRYPTO_WALLETS_NETWORKS_DATA } from "./crypto-data";

const NETWORK_MAP: Record<number, CryptoNetwork> = {
  1: "ERC20",
  2: "TRC20",
};

const Crypto = () => {
  const {
    handleCryptoRequestClick,
    selectedNetwork,
    handleSelectNetwork,
    openGenerateWalletModal,
    handleOpenGenerateWalletModal,
    hasWallets,
    isWalletsLoading,
    networkWalletDetails,
    isNetworkWalletsLoading,
  } = useCrypto();

  return (
    <>
      <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="16px">
        <CommonSearch placeholder="Search..." backgroundColor="white" />
        <Button
          variant="outlined"
          size="medium"
          onClick={handleCryptoRequestClick}
        >
          My Requests
        </Button>
      </Box>

      {!isWalletsLoading && !hasWallets && (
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
              <PlusIcon sx={{ marginBottom: "8px", marginTop: "90px" }} />
              <Typography variant="textLg" fontWeight="600" mb="8px">
                Request Crypto Wallet
              </Typography>
              <Typography variant="textSm" color="grayscale.400" mb="12px">
                Submit a request for crypto wallet
              </Typography>
              <Button
                variant="contained"
                size="medium"
                color="primary"
                sx={{ mb: "90px" }}
                onClick={handleOpenGenerateWalletModal}
              >
                Request Wallet
              </Button>
            </Box>
          </Box>
        </CommonCard>
      )}

      {hasWallets && (
        <>
          <Box
            sx={{
              display: "flex",
              gap: "16px",
              mt: "24px",
              mb: "24px",
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            {REQUEST_CRYPTO_WALLETS_NETWORKS_DATA.map((network) => {
              const networkKey = NETWORK_MAP[network.id];
              const isSelected = selectedNetwork === networkKey;
              return (
                <Box
                  key={network.id}
                  onClick={() => handleSelectNetwork(networkKey)}
                  sx={{
                    flex: 1,
                    maxWidth: { xs: "100%", sm: "342px" },
                    backgroundColor: "common.white",
                    borderRadius: "12px",
                    padding: "16px",
                    border: 1,
                    borderColor: isSelected
                      ? "secondary.800"
                      : "grayscale.200",
                    cursor: "pointer",
                  }}
                >
                  <Box>
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                      mb="21px"
                    >
                      <Box
                        component="img"
                        src={network.icon.src}
                        alt={network.label}
                        sx={{ width: 32, height: 32 }}
                      />
                      {isSelected && (
                        <Box>
                          <CheckCircleIcon
                            sx={{ color: "secondary.800", fontSize: 28 }}
                          />
                        </Box>
                      )}
                    </Box>

                    <Typography
                      variant="textMd"
                      fontWeight="600"
                      color="grayscale.800"
                    >
                      {network.label.replace(/ \(.*\)/, "")}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>

          <Box>
            {selectedNetwork === "ERC20" && (
              <Erc20
                walletDetails={networkWalletDetails}
                isLoading={isNetworkWalletsLoading}
              />
            )}
            {selectedNetwork === "TRC20" && (
              <Trc20
                walletDetails={networkWalletDetails}
                isLoading={isNetworkWalletsLoading}
              />
            )}
          </Box>
        </>
      )}

      {openGenerateWalletModal && (
        <SetupWallets
          open={openGenerateWalletModal}
          onClose={handleOpenGenerateWalletModal}
        />
      )}
    </>
  );
};

export default Crypto;
