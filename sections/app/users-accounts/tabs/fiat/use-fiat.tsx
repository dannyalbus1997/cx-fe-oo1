"use client";
import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { paths } from "@root/path";
import { useRouter } from "next/navigation";
import type { AccountCard } from "./cards/fiat-cards.interface";
import { useGetAccountsQuery } from "@root/services/app/users-accounts/users-accounts.api";
import { PAGINATION } from "@root/utils";

const useFiat = () => {
  const router = useRouter();
  const [selectedCardId, setSelectedCardId] = useState<string>("");
  const [isRequestAccountModalOpen, setIsRequestAccountModalOpen] = useState(false);
  const isInitialized = useRef(false);

  const [params, setParams] = useState<{ search: string, offset: number, limit: number }>({
    search: "",
    offset: 0,
    limit: 500,
  });

  const { data: accounts, isLoading: isAccountsLoading } = useGetAccountsQuery({
    params: {
      offset: PAGINATION?.CURRENT_PAGE,
      limit: PAGINATION?.PAGE_LIMIT,
      search: "",
    },
  });
  const accountsData = accounts?.data?.records;

  useEffect(() => {
    if (accountsData && accountsData?.length > 0 && !isInitialized?.current) {
      const firstCardId = accountsData[0]?.id;
      if (firstCardId) {
        setSelectedCardId(firstCardId);
        isInitialized.current = true;
      }
    }
  }, [accountsData]);

  const selectedCard = useMemo(() => {
    if (!accountsData || accountsData?.length === 0) {
      return null;
    }
    if (!selectedCardId) {
      return accountsData[0] || null;
    }
    return accountsData?.find((card: AccountCard) => card?.id === selectedCardId) || accountsData[0] || null;
  }, [selectedCardId, accountsData]);

  const handleCardClick = (cardId: string) => {
    setSelectedCardId(cardId);
  };

  const handleRequestAccountClick = () => {
    setIsRequestAccountModalOpen(true);
  };

  const handleMyRequestsClick = () => {
    router.push(paths?.myRequests);
  };

  const handleSearch = useCallback((value: string): void => {
    setParams((prev) => ({
      ...prev,
      search: value,
      offset: 0,
    }));
  }, []);

  return {
    params,
    handleSearch,
    selectedCard,
    accountsData,
    selectedCardId,
    handleCardClick,
    isAccountsLoading,
    handleMyRequestsClick,
    handleRequestAccountClick,
    isRequestAccountModalOpen,
    setIsRequestAccountModalOpen,
  };
};

export default useFiat;

