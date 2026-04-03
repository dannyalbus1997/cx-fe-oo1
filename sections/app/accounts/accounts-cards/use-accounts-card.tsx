import { useMemo } from "react";
import { useGetAccountsWidgetsDataQuery } from "@root/services/app/accounts-api/accounts-api";
import { ACCOUNTS_CARD_DATA } from "./accounts-card-data";

interface ApiData {
  blockedAccounts: number;
  underReviewAccounts: number;
  offboardingAccounts: number;
  activeAccounts: number;
  freezingAccounts: number;
  todayAccounts: number;
  totalAccounts: number;
}

interface CardData {
  id: number;
  title: string;
  count: string | number;
  icon: any;
}

/**
 * Format count: if single digit (1-9), add leading zero
 */
const formatCount = (count: number | string): string => {
  const numCount = typeof count === "string" ? parseInt(count) : count;
  if (numCount > 0 && numCount < 10) {
    return `0${numCount}`;
  }
  return numCount.toString();
};

const useAccountsCard = () => {
  const { data: accountsWidgetsData, isLoading } =
    useGetAccountsWidgetsDataQuery("accounts");

  const cardsData = useMemo(() => {
    if (!accountsWidgetsData?.data) {
      return ACCOUNTS_CARD_DATA.map((card) => ({
        ...card,
        count: formatCount(card.count),
      }));
    }

    const apiData: ApiData = accountsWidgetsData.data;

    // Map API fields to card titles
    const dataMapping: Record<string, keyof ApiData> = {
      "Today's Accounts": "todayAccounts",
      "Under Review": "underReviewAccounts",
      "Offboarded Accounts": "offboardingAccounts",
      "Active Accounts": "activeAccounts",
      "Blocked Accounts": "blockedAccounts",
      "Total Accounts": "totalAccounts",
    };

    return ACCOUNTS_CARD_DATA.map((card) => {
      const apiField = dataMapping[card.title];
      const count = apiField ? apiData[apiField] : card.count;
      const finalCount = count ?? 0;

      return {
        ...card,
        count: formatCount(finalCount),
      };
    });
  }, [accountsWidgetsData]);

  return {
    cardsData,
    isLoading,
  };
};

export default useAccountsCard;