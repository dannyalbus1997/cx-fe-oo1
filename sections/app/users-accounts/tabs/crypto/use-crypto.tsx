"use client";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import { useState, useMemo } from "react";
import { useSelector } from "@root/store";
import type { RootState } from "@root/store";
import { useGetCryptoWalletsQuery } from "@root/services/app/accounts-crypto-api/accounts-crypto-api";

export type CryptoNetwork = "ERC20" | "TRC20";

export type NetworkWalletDetails = {
  primaryAddress: string;
  usdtBalance: string;
  usdcBalance: string;
  isActive: boolean;
};

const getBalanceForCurrency = (wallets: any[], currency: string): string => {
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

const useCrypto = () => {
  const router = useRouter();
  const [openGenerateWalletModal, setGenerateWalletModal] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState<CryptoNetwork>("ERC20");

  const user = useSelector((state: RootState) => state.auth.user);
  const companyId = user?.companyId ?? (user as any)?.company?.id ?? "";

  const {
    data: walletsResponse,
    isLoading: isWalletsLoading,
    isFetching: isWalletsFetching,
  } = useGetCryptoWalletsQuery(
    { companyId },
    { skip: !companyId }
  );

  const {
    data: networkWalletsResponse,
    isLoading: isNetworkWalletsLoading,
    isFetching: isNetworkWalletsFetching,
  } = useGetCryptoWalletsQuery(
    { companyId, networks: selectedNetwork },
    { skip: !companyId }
  );

  const raw = (walletsResponse as any)?.data ?? walletsResponse;
  const wallets =
    (Array.isArray(raw) ? raw : (raw as any)?.records) ?? [];

  const hasWallets = wallets.length > 0;

  const networkWalletDetails: NetworkWalletDetails = useMemo(() => {
    const raw =
      (networkWalletsResponse as any)?.data ?? networkWalletsResponse;
    const wallets =
      (Array.isArray(raw) ? raw : (raw as any)?.records) ?? [];
    const primaryAddress =
      wallets[0]?.address ??
      wallets[0]?.walletAddress ??
      wallets[0]?.publicAddress ??
      "-";
    const usdtBalance = getBalanceForCurrency(wallets, "USDT");
    const usdcBalance = getBalanceForCurrency(wallets, "USDC");
    const isActive =
      wallets.length > 0 ? Boolean(wallets[0]?.isActive) : true;
    return {
      primaryAddress,
      usdtBalance,
      usdcBalance,
      isActive,
    };
  }, [networkWalletsResponse]);

      const handleCryptoRequestClick = () => {
        router.push(`${paths?.myCryptoRequests}?type=crypto`);
      };

  const handleOpenGenerateWalletModal = (): void => {
    setGenerateWalletModal(!openGenerateWalletModal);
  };

  const handleSelectNetwork = (network: CryptoNetwork) => {
    setSelectedNetwork(network);
  };

  return {
    handleCryptoRequestClick,
    handleOpenGenerateWalletModal,
    openGenerateWalletModal,
    selectedNetwork,
    handleSelectNetwork,
    wallets,
    hasWallets,
    isWalletsLoading: isWalletsLoading || isWalletsFetching,
    networkWalletDetails,
    isNetworkWalletsLoading: isNetworkWalletsLoading || isNetworkWalletsFetching,
  };
};

export default useCrypto
