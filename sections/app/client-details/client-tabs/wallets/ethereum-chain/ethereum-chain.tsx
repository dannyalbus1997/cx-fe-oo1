import { Box, Typography } from "@mui/material";
import {
  Button,
  ChipStatus,
  CommonCard,
  CommonSearch,
  CustomSkeleton,
  CustomTable,
  DropdownButton,
  FilterButtonIcon,
  SwitchField,
} from "@root/components";
import { EthereumIcon } from "@root/images";
import React from "react";
import OperationsWallet from "../models/operations-wallet/operations-wallet";
import useEthereumChain from "./use-ethereum-chain";
import CryptoNetworkFees from "../models/crypto-network-fees/crypto-network-fees";
import {
  ETHEREUM_CHAIN_DROPDOWN_OPTIONS,
  ETHEREUM_CHAIN_TABLE_COLUMNS,
  ETHEREUM_CHAIN_DATA,
} from "./ethereum-chain.data";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import EtherumChainFilter from "./etheruem-chain-filter/etherum-chain-filter";

const EthereumChain = () => {
  const {
    handleOpenOperationsWalletModal,
    openOperationsWalletModal,
    handleOpenCryptoNetworkFeesModal,
    openCryptoNetworkFeesModal,
    isFilterDrawerOpen,
    handleOpenFilterDrawer,
    handleCloseFilterDrawer,
    usdtBalance,
    usdcBalance,
    primaryAddress,
    isActive,
    handleStatusChange,
    isStatusLoading,
    isWalletsLoading,
  } = useEthereumChain();
  return (
    <Box>
      <CommonCard customStyles={{ padding: "24px" }}>
        {isWalletsLoading ? (
          <Box display="flex" flexDirection="column" gap={2}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box display="flex" alignItems="center" gap="12px">
                <CustomSkeleton variant="circular" width={32} height={32} />
                <CustomSkeleton width={140} height={28} variant="rounded" />
              </Box>
              <Box display="flex" gap="16px">
                <CustomSkeleton width={120} height={28} variant="rounded" />
                <CustomSkeleton width={120} height={28} variant="rounded" />
              </Box>
            </Box>
            <CustomSkeleton width="100%" height={20} variant="rounded" />
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <CustomSkeleton width={80} height={32} variant="rounded" />
              <Box display="flex" gap="16px">
                <CustomSkeleton width={200} height={36} variant="rounded" />
                <CustomSkeleton width={180} height={36} variant="rounded" />
              </Box>
            </Box>
          </Box>
        ) : (
          <>
            <Box display="flex" justifyContent="space-between" flexWrap="wrap" gap="16px" alignItems="start" mb={{ xs: "30px", sm: "12px" }}>
              <Box>
                <Box
                  display="flex"
                  gap="12px"
                  mb={{ xs: "12px", sm: "6px" }}
                >
                  <Box
                    component="img"
                    src={EthereumIcon.src}
                    alt={"Ethereum"}
                    sx={{ width: 32, height: 32 }}
                  
                  />
                  <Typography variant="textLg" fontWeight="600">
                    Ethereum Chain
                  </Typography>
                </Box>
                <Typography variant="textSm" color="grayscale.400">
                  {primaryAddress}
                </Typography>
              </Box>
              <Box display="flex" gap="16px" flexWrap="wrap">
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  gap="8px"
                >
                  <Typography variant="textSm" color="grayscale.400">
                    USDT Balance
                  </Typography>
                  <ChipStatus
                    label={usdtBalance}
                    variant="filled"
                    type="success"
                    size="small"
                    shape="pill"
                  />
                </Box>
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  gap="8px"
                >
                  <Typography variant="textSm" color="grayscale.400">
                    USDC Balance
                  </Typography>
                  <ChipStatus
                    label={usdcBalance}
                    variant="filled"
                    type="info"
                    size="small"
                    shape="pill"
                  />
                </Box>
              </Box>
            </Box>

            <Box display="flex" justifyContent="space-between" mb="12px" flexWrap="wrap" gap="16px" alignItems="start">
              <SwitchField
                checked={isActive}
                onChange={handleStatusChange}
                disabled={isStatusLoading}
                label="Active"
              />
              <Box display="flex" gap="16px" flexWrap="wrap">
                <Button
                  variant="outlined"
                  size="medium"
                  color="primary"
                  onClick={handleOpenOperationsWalletModal}
                  sx={{ width: { xs: "100%", sm: "auto" } }}
                >
                  Withdraw to Operations Wallet
                </Button>
                <Button
                  variant="outlined"
                  size="medium"
                  color="primary"
                  onClick={handleOpenCryptoNetworkFeesModal}
                  sx={{ width: { xs: "100%", sm: "auto" } }}
                >
                  Crypto Network Fees
                </Button>
              </Box>
            </Box>
          </>
        )}
      </CommonCard>

      <CommonCard customStyles={{ padding: "24px" }}>
        <Box display="flex" justifyContent="space-between" flexWrap="wrap" gap="16px" mb="16px">
          <CommonSearch label="Search" />
          <Box display="flex" gap="16px" >
            <DropdownButton
              dropdownOptions={ETHEREUM_CHAIN_DROPDOWN_OPTIONS}
              btnVariant="outlined"
              color="inherit"
              endIcon={<KeyboardArrowDownIcon />}
              dropdownName="Download"
            />

            <Button
              variant="outlined"
              size="medium"
              color="primary"
              startIcon={<FilterButtonIcon />}
              onClick={handleOpenFilterDrawer}
            >
              Filter
            </Button>
          </Box>
        </Box>

        <CustomTable
          columns={ETHEREUM_CHAIN_TABLE_COLUMNS}
          data={ETHEREUM_CHAIN_DATA}
          isLoading={false}
          isError={false}
          isSuccess={true}
          isFetching={false}
          isPagination={true}
          showSerialNo={true}
          serialNoTitle="Sr"
        />
      </CommonCard>

      {openOperationsWalletModal && (
        <OperationsWallet
          open={openOperationsWalletModal}
          onClose={handleOpenOperationsWalletModal}
        />
      )}
      {openCryptoNetworkFeesModal && (
        <CryptoNetworkFees
          open={openCryptoNetworkFeesModal}
          onClose={handleOpenCryptoNetworkFeesModal}
        />
      )}
      <EtherumChainFilter
        isDrawerOpen={isFilterDrawerOpen}
        onClose={handleCloseFilterDrawer}
      />
    </Box>
  );
};

export default EthereumChain;
