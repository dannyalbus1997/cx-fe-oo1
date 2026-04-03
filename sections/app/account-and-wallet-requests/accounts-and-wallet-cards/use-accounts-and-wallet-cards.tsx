import { useMemo } from "react";
import type { AccountStatsData } from "@root/services/app/account-and-wallet-requests-api/account-and-wallet-requests-api";
import { useGetAccountStatsQuery } from "@root/services/app/account-and-wallet-requests-api/account-and-wallet-requests-api";
import { ACCOUNTS_AND_WALLET_CARDS_DATA } from "./accounts-and-wallet-cards-data";

/**
 * Format count: if single digit (1-9), add leading zero
 */
const formatCount = (count: number | string): string => {
  const numCount = typeof count === "string" ? parseInt(String(count), 10) : count;
  if (!Number.isFinite(numCount)) return "0";
  if (numCount > 0 && numCount < 10) {
    return `0${numCount}`;
  }
  return String(numCount);
};

const CARD_TO_API_KEY: Record<string, keyof AccountStatsData> = {
  Total: "total",
  Pending: "pending",
  Rejected: "rejected",
  Approved: "approved",
};

const useAccountsAndWalletCards = () => {
  const { data: statsResponse, isLoading, isError } = useGetAccountStatsQuery();

  const cardsData = useMemo(() => {
    const apiData = statsResponse?.data;
    return ACCOUNTS_AND_WALLET_CARDS_DATA.map((card) => {
      const apiKey = CARD_TO_API_KEY[card.title];
      const count = apiKey && apiData ? (apiData[apiKey] ?? 0) : 0;
      return {
        ...card,
        count: formatCount(count),
      };
    });
  }, [statsResponse?.data]);

  return {
    cardsData,
    isLoading,
    isError,
  };
};

export default useAccountsAndWalletCards;