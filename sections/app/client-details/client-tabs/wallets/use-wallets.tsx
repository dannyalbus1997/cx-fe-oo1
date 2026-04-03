'use client';

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useGetCryptoWalletsQuery } from "@root/services/app/crypto-wallets/crypto-wallets-api";

const useWallets = () => {
  const [openGenerateWalletModal, setGenerateWalletModal] = useState(false);

  const searchParams = useSearchParams();
  const companyId =
    searchParams.get("clientId") ?? searchParams.get("companyId") ?? "";

  const {
    data: walletsResponse,
    isLoading,
    isFetching,
  } = useGetCryptoWalletsQuery(
    { companyId },
    { skip: !companyId }
  );

  const raw = (walletsResponse as any)?.data ?? walletsResponse;
  const wallets =
    (Array.isArray(raw) ? raw : (raw as any)?.records) ?? [];

  const handleOpenGenerateWalletModal = (): void => {
    setGenerateWalletModal(true);
  };

  const handleCloseGenerateWalletModal = (): void => {
    setGenerateWalletModal(false);
  };

  return {
    wallets,
    isLoading: isLoading || isFetching,
    openGenerateWalletModal,
    handleOpenGenerateWalletModal,
    handleCloseGenerateWalletModal,
    raw
  };
};

export default useWallets;
