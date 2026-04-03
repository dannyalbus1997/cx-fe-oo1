"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { buildCurrencyCardsFromSummary, formatBalanceForCurrency } from "./account-details.data";
import { useGetMassPayoutAccountsQuery } from "@root/services/app/mass-payout/mass-payout-api";
import { PAGINATION } from "@root/utils/constants";
import { useFormContext } from "react-hook-form";

type AccountRecord = {
  id: string;
  currencyCode: string;
  availableBalance: string;
  friendlyName: string;
  bankAccountNumber?: string;
  iban?: string;
};

function maskAccountNumber(value: string | undefined): string {
  if (!value) return "****";
  if (value.length <= 4) return value;
  return `****${value.slice(-4)}`;
}

export const useAccountDetails = () => {
  const { watch, setValue } = useFormContext();
  const [params, setParams] = useState<{ search: string; limit: number; offset: number }>({
    search: "",
    limit: PAGINATION?.PAGE_LIMIT,
    offset: PAGINATION?.CURRENT_PAGE,
  });
  const accountCurrency = watch("accountCurrency");
  const sourceAccount = watch("sourceAccount");
  const searchQuery = watch("searchAccount") || "";



  const { data: accounts, isLoading: isLoadingAccounts } = useGetMassPayoutAccountsQuery({ params });

  const records = useMemo(
    () => (accounts?.data?.records ?? []) as AccountRecord[],
    [accounts?.data?.records]
  );

  const currencyCardOptions = useMemo(
    () => buildCurrencyCardsFromSummary(accounts?.data?.summary),
    [accounts?.data?.summary]
  );

  const accountsForList = useMemo(() => {
    return records.map((r) => ({
      value: r?.id,
      label: r?.friendlyName,
      accountNumber: maskAccountNumber(r?.bankAccountNumber ?? r?.iban),
      balance: formatBalanceForCurrency(r?.currencyCode, r?.availableBalance),
      currency: r?.currencyCode,
    }));
  }, [records]);

  const handleSearch = useCallback((value: string): void => {
    setParams((prev) => ({
      ...prev,
      search: value,
      offset: PAGINATION?.CURRENT_PAGE,
    }));
  }, []);

  useEffect(() => {
    if (!sourceAccount || !accountsForList.length) return;
    const selected = accountsForList?.find((a) => a.value === sourceAccount);
    if (selected?.currency) {
      setValue("accountCurrency", selected?.currency);
    }
  }, [sourceAccount, accountsForList, setValue]);

  const filteredAccounts = useMemo(() => {
    return accountsForList?.filter((account) => {
      const matchesCurrency = account?.currency === accountCurrency;
      const matchesSearch = account?.label
        ?.toLowerCase()
        ?.includes(searchQuery?.toLowerCase());
      return matchesCurrency && matchesSearch;
    });
  }, [accountsForList, accountCurrency, searchQuery]);

  const selectedRecord = useMemo(
    () => records?.find((r) => r?.id === sourceAccount) ?? null,
    [records, sourceAccount]
  );

  const selectedBankAccountNumber = selectedRecord?.bankAccountNumber ?? "";

  return {
    selectedBankAccountNumber,
    currencyCardOptions,
    isLoadingAccounts,
    filteredAccounts,
    accountCurrency,
    sourceAccount,
    handleSearch,
    searchQuery,
    setValue,
  };
};

