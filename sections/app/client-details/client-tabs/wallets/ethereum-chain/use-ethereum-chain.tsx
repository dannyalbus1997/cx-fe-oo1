'use client';

import { useState } from 'react';
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import {
  useGetCryptoWalletsQuery,
  useUpdateCryptoWalletStatusMutation,
} from "@root/services/app/crypto-wallets/crypto-wallets-api";

const useEthereumChain = () => {
  const [openOperationsWalletModal, setOperationsWalletModal] = useState(false);
  const [openCryptoNetworkFeesModal, setCryptoNetworkFeesModal] = useState(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const searchParams = useSearchParams();
  const companyId =
    searchParams.get("clientId") ?? searchParams.get("companyId") ?? "";

  const {
    data: walletsResponse,
    isLoading: isWalletsLoading,
    isFetching: isWalletsFetching,
  } = useGetCryptoWalletsQuery(
    { companyId, networks: "ERC20" },
    { skip: !companyId }
  );

  const [updateCryptoWalletStatus, { isLoading: isStatusLoading }] =
    useUpdateCryptoWalletStatusMutation();

  const raw = (walletsResponse as any)?.data ?? walletsResponse;
  const wallets =
    (Array.isArray(raw) ? raw : (raw as any)?.records) ?? [];

  const getBalanceForCurrency = (currency: string): string => {
    const total = wallets.reduce((sum: number, item: any) => {
      const code =
        item?.currencyCode ?? item?.assetCode ?? item?.currency ?? "";
      const balance = Number(
        item?.balance ?? item?.availableBalance ?? item?.amount ?? 0
      );
      if (code === currency) {
        return sum + (isNaN(balance) ? 0 : balance);
      }
      return sum;
    }, 0);

    return total.toFixed(2);
  };

  const usdtBalance = getBalanceForCurrency("USDT");
  const usdcBalance = getBalanceForCurrency("USDC");
  const primaryAddress =
    wallets[0]?.address ??
    wallets[0]?.walletAddress ??
    wallets[0]?.publicAddress ??
    "-";

  const isActive = wallets.length > 0 ? Boolean(wallets[0]?.isActive) : true;

  const handleStatusChange = async (_: unknown, checked: boolean) => {
    if (!companyId) {
      toast.error("Company ID is required");
      return;
    }
    try {
      await updateCryptoWalletStatus({
        companyId,
        network: "ERC20",
        isActive: checked,
      }).unwrap();
      toast.success(
        checked ? "Wallets activated successfully" : "Wallets deactivated successfully"
      );
    } catch (error: any) {
      toast.error(
        error?.data?.message ?? "Failed to update wallet status. Please try again."
      );
    }
  };

  const handleOpenOperationsWalletModal = (): void => {
    setOperationsWalletModal(!openOperationsWalletModal);
  };
  const handleOpenCryptoNetworkFeesModal = (): void => {
    setCryptoNetworkFeesModal(!openCryptoNetworkFeesModal);
  };
  const handleOpenFilterDrawer = (): void => {
    setIsFilterDrawerOpen(true);
  };
  const handleCloseFilterDrawer = (): void => {
    setIsFilterDrawerOpen(false);
  };

  return {
    // UI state/handlers
    handleOpenOperationsWalletModal,
    openOperationsWalletModal,
    handleOpenCryptoNetworkFeesModal,
    openCryptoNetworkFeesModal,
    isFilterDrawerOpen,
    handleOpenFilterDrawer,
    handleCloseFilterDrawer,
    // data from API for header card
    usdtBalance,
    usdcBalance,
    primaryAddress,
    isActive,
    handleStatusChange,
    isStatusLoading,
    isWalletsLoading: isWalletsLoading || isWalletsFetching,
  };
};

export default useEthereumChain;
