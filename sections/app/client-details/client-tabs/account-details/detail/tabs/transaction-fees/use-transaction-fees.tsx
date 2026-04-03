"use client";

import type { FeeProfile } from "@root/services/app/fee-profiles";
import { useLazyGetFeeProfilesQuery } from "@root/services/app/fee-profiles";
import {
  useGetAccountTransactionFeeQuery,
  usePostTransactionFeeMutation,
} from "@root/services/app/openpayd/openpayd-api";
import { useGetFeeProfilePaymentMethodsQuery } from "@root/services/app/settings/fee-profiles/fee-api";
import { errorSnackbar, successSnackbar } from "@root/utils";
import { useEffect, useMemo, useState } from "react";

export const DEFAULT_CARD_FEES = {
  incomingBaseFee: "",
  incomingPercentageFee: "",
  incomingMinimumFee: "",
  incomingMaximumFee: "",
  outgoingBaseFee: "",
  outgoingPercentageFee: "",
  outgoingMinimumFee: "",
  outgoingMaximumFee: "",
};

export type CardFees = typeof DEFAULT_CARD_FEES;

export interface PaymentMethodItem {
  name: string;
  currencyCode: string | null;
  slug: string;
}

export interface TransactionFeeCardItem {
  id: string;
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

interface UseTransactionFeesParams {
  accountId?: string | null;
  currency?: "EUR" | "GBP" | null;
}

export function useTransactionFees({
  accountId,
  currency,
}: UseTransactionFeesParams) {
  const [feeProfile, setFeeProfile] = useState<FeeProfile | null>(null);
  const [feeProfileOptions, setFeeProfileOptions] = useState<FeeProfile[]>([]);
  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText, setDebouncedSearchText] = useState("");
  const [checkedBySlug, setCheckedBySlug] = useState<Record<string, boolean>>(
    () => ({}),
  );
  const [cardFees, setCardFees] = useState<Record<string, CardFees>>({});

  const { data: paymentMethodsResponse, isLoading: isPaymentMethodsLoading } =
    useGetFeeProfilePaymentMethodsQuery(
      {
        params: {
          serviceProviderId: accountId ?? "",
          ...(currency ? { currencyCode: currency } : {}),
        },
      },
      { skip: !accountId },
    );

  const paymentMethods: PaymentMethodItem[] = useMemo(() => {
    const raw = (paymentMethodsResponse as any)?.data;
    if (Array.isArray(raw)) return raw;
    if (raw?.data && Array.isArray(raw.data)) return raw.data;
    return [];
  }, [paymentMethodsResponse]);

  const { data: accountFeeResponse, refetch: refetchAccountFee } =
    useGetAccountTransactionFeeQuery(
      { accountId: accountId ?? "" },
      { skip: !accountId },
    );

  const [postTransactionFee, { isLoading: isUpdatingFee }] =
    usePostTransactionFeeMutation();

  const accountFeeData = (accountFeeResponse as any)?.data ?? null;
  const isReadOnly = accountFeeData?.source === true;

  useEffect(() => {
    if (!paymentMethods.length) return;
    setCardFees((prev) => {
      const next = { ...prev };
      paymentMethods.forEach((pm) => {
        if (!next[pm.slug]) next[pm.slug] = { ...DEFAULT_CARD_FEES };
      });
      return next;
    });
    setCheckedBySlug((prev) => {
      const next = { ...prev };
      paymentMethods.forEach((pm) => {
        if (prev[pm.slug] === undefined) next[pm.slug] = false;
      });
      return next;
    });
  }, [paymentMethods]);

  useEffect(() => {
    if (!accountFeeData?.transactionFees || !paymentMethods.length) return;

    const tf = accountFeeData.transactionFees as Record<
      string,
      {
        isEnabled?: boolean;
        incoming?: {
          baseFee?: number;
          percentage?: number;
          minFee?: number;
          maxFee?: number;
        };
        outgoing?: {
          baseFee?: number;
          percentage?: number;
          minFee?: number;
          maxFee?: number;
        };
      }
    >;

    setCardFees((prev) => {
      const next = { ...prev };
      paymentMethods.forEach((pm) => {
        const section = tf[pm.slug];
        const inc = section?.incoming ?? {};
        const out = section?.outgoing ?? {};
        if (section) {
          next[pm.slug] = {
            incomingBaseFee: String(inc.baseFee ?? ""),
            incomingPercentageFee: String(inc.percentage ?? ""),
            incomingMinimumFee: String(inc.minFee ?? ""),
            incomingMaximumFee: String(inc.maxFee ?? ""),
            outgoingBaseFee: String(out.baseFee ?? ""),
            outgoingPercentageFee: String(out.percentage ?? ""),
            outgoingMinimumFee: String(out.minFee ?? ""),
            outgoingMaximumFee: String(out.maxFee ?? ""),
          };
        }
      });
      return next;
    });

    setCheckedBySlug((prev) => {
      const next = { ...prev };
      paymentMethods.forEach((pm) => {
        const section = tf[pm.slug];
        if (!section) return;
        const inc = section.incoming ?? {};
        const out = section.outgoing ?? {};
        const hasFees =
          (inc.baseFee ?? 0) > 0 ||
          (inc.percentage ?? 0) > 0 ||
          (inc.minFee ?? 0) > 0 ||
          (inc.maxFee ?? 0) > 0 ||
          (out.baseFee ?? 0) > 0 ||
          (out.percentage ?? 0) > 0 ||
          (out.minFee ?? 0) > 0 ||
          (out.maxFee ?? 0) > 0;
        next[pm.slug] =
          typeof section.isEnabled === "boolean" ? section.isEnabled : hasFees;
      });
      return next;
    });
  }, [accountFeeData, paymentMethods]);

  useEffect(() => {
    const backendProfile = (accountFeeData as any)?.feeProfile as
      | { id?: string; feeProfileName?: string; description?: string }
      | undefined;

    if (!backendProfile?.id || !backendProfile?.feeProfileName) return;

    setFeeProfile((prev) =>
      prev?.id === backendProfile.id
        ? prev
        : ({
            id: backendProfile.id,
            feeProfileName: backendProfile.feeProfileName,
            description: backendProfile.description ?? "",
          } as FeeProfile),
    );

    setFeeProfileOptions((prev) => {
      if (prev.some((p) => p.id === backendProfile.id)) return prev;
      return [
        {
          id: backendProfile.id as string,
          feeProfileName: backendProfile.feeProfileName as string,
          description: backendProfile.description ?? "",
        } as FeeProfile,
        ...prev,
      ];
    });
  }, [accountFeeData]);

  const [getFeeProfiles, { isLoading: isFeeProfilesLoading, isFetching }] =
    useLazyGetFeeProfilesQuery();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    if (!debouncedSearchText) return;
    const fetchSearchResults = async () => {
      if (!accountId) return;
      try {
        const response: any = await getFeeProfiles({
          serviceProviderId: accountId,
          all: true,
          search: debouncedSearchText,
        }).unwrap();
        const records =
          response?.records ||
          response?.data?.records ||
          (Array.isArray(response) ? response : []);
        setFeeProfileOptions(Array.isArray(records) ? records : []);
      } catch (error: any) {
        errorSnackbar(error?.data?.message || "Failed to load fee profiles");
      }
    };
    fetchSearchResults();
  }, [debouncedSearchText, accountId, getFeeProfiles]);

  const handleFeeProfileDropdownOpen = async () => {
    if (!accountId) {
      errorSnackbar("Account ID is missing");
      return;
    }
    if (feeProfileOptions.length > 0 && !debouncedSearchText) {
      return;
    }
    try {
      const response: any = await getFeeProfiles({
        serviceProviderId: accountId,
        all: true,
        ...(debouncedSearchText ? { search: debouncedSearchText } : {}),
      }).unwrap();
      const records =
        response?.records ||
        response?.data?.records ||
        (Array.isArray(response) ? response : []);
      setFeeProfileOptions(Array.isArray(records) ? records : []);
    } catch (error: any) {
      errorSnackbar(error?.data?.message || "Failed to load fee profiles");
    }
  };

  const handleFeeProfileSearch = (search: string) => {
    setSearchText(search);
  };

  useEffect(() => {
    if (!feeProfile?.transactionFees || !paymentMethods.length) return;

    const newCardFees: Record<string, CardFees> = {};
    const newCheckedBySlug: Record<string, boolean> = {};

    paymentMethods.forEach((pm) => {
      const slug = pm.slug;
      const transactionFees = (
        feeProfile.transactionFees as Record<string, any>
      )?.[slug];

      if (transactionFees) {
        const { incoming, outgoing } = transactionFees;
        const isEnabled =
          (incoming?.baseFee ?? 0) > 0 ||
          (incoming?.percentage ?? 0) > 0 ||
          (incoming?.minFee ?? 0) > 0 ||
          (incoming?.maxFee ?? 0) > 0 ||
          (outgoing?.baseFee ?? 0) > 0 ||
          (outgoing?.percentage ?? 0) > 0 ||
          (outgoing?.minFee ?? 0) > 0 ||
          (outgoing?.maxFee ?? 0) > 0;

        newCheckedBySlug[slug] = isEnabled;
        newCardFees[slug] = {
          incomingBaseFee: String(incoming?.baseFee ?? ""),
          incomingPercentageFee: String(incoming?.percentage ?? ""),
          incomingMinimumFee: String(incoming?.minFee ?? ""),
          incomingMaximumFee: String(incoming?.maxFee ?? ""),
          outgoingBaseFee: String(outgoing?.baseFee ?? ""),
          outgoingPercentageFee: String(outgoing?.percentage ?? ""),
          outgoingMinimumFee: String(outgoing?.minFee ?? ""),
          outgoingMaximumFee: String(outgoing?.maxFee ?? ""),
        };
      } else {
        newCheckedBySlug[slug] = false;
        newCardFees[slug] = { ...DEFAULT_CARD_FEES };
      }
    });

    setCardFees(newCardFees);
    setCheckedBySlug(newCheckedBySlug);
  }, [feeProfile, paymentMethods]);

  const handleCardFeeChange =
    (cardId: string) => (field: keyof CardFees) => (value: string | number) => {
      setCardFees((prev) => ({
        ...prev,
        [cardId]: {
          ...(prev[cardId] ?? DEFAULT_CARD_FEES),
          [field]: value as string,
        },
      }));
    };

  const getCardFees = (cardId: string) => cardFees[cardId] ?? DEFAULT_CARD_FEES;

  const handleToggleChange = (slug: string) => (checked: boolean) => {
    setCheckedBySlug((prev) => ({ ...prev, [slug]: checked }));
  };

  const transactionFeeCards: TransactionFeeCardItem[] = useMemo(
    () =>
      paymentMethods.map((pm) => ({
        id: pm.slug,
        title: pm.name,
        description: "Apply Fees",
        checked: checkedBySlug[pm.slug] ?? false,
        onChange: handleToggleChange(pm.slug),
      })),
    [paymentMethods, checkedBySlug],
  );

  const handleUpdateAccount = async () => {
    if (isReadOnly) return;
    if (!accountId) {
      errorSnackbar("Account is required");
      return;
    }

    try {
      if (feeProfile?.id) {
        await postTransactionFee({
          accountId,
          feeProfileId: feeProfile.id,
        }).unwrap();
      } else {
        if (!paymentMethods.length) {
          errorSnackbar("No payment methods loaded");
          return;
        }

        const parseNum = (v: string): number => {
          const n = Number(v);
          return Number.isFinite(n) ? n : 0;
        };

        const customFeeTypes: Record<
          string,
          {
            isEnabled: boolean;
            incoming: {
              baseFee: number;
              percentage: number;
              minFee: number;
              maxFee: number;
            };
            outgoing: {
              baseFee: number;
              percentage: number;
              minFee: number;
              maxFee: number;
            };
          }
        > = {};

        paymentMethods.forEach((pm) => {
          const fees = cardFees[pm.slug] ?? DEFAULT_CARD_FEES;
          const isEnabled = checkedBySlug[pm.slug] ?? false;
          customFeeTypes[pm.slug] = {
            isEnabled,
            incoming: {
              baseFee: parseNum(fees.incomingBaseFee),
              percentage: parseNum(fees.incomingPercentageFee),
              minFee: parseNum(fees.incomingMinimumFee),
              maxFee: parseNum(fees.incomingMaximumFee),
            },
            outgoing: {
              baseFee: parseNum(fees.outgoingBaseFee),
              percentage: parseNum(fees.outgoingPercentageFee),
              minFee: parseNum(fees.outgoingMinimumFee),
              maxFee: parseNum(fees.outgoingMaximumFee),
            },
          };
        });

        await postTransactionFee({
          accountId,
          customFeeTypes,
        }).unwrap();
      }

      successSnackbar("Transaction fees updated successfully");
      refetchAccountFee();
    } catch (error: any) {
      const message =
        error?.data?.message ||
        (Array.isArray(error?.data?.errors) && error?.data?.errors?.[0]) ||
        "Failed to update transaction fees";
      errorSnackbar(message);
    }
  };

  return {
    accountId,
    feeProfile,
    setFeeProfile,
    feeProfileOptions,
    paymentMethods,
    isPaymentMethodsLoading,
    transactionFeeCards,
    getCardFees,
    handleCardFeeChange,
    handleFeeProfileDropdownOpen,
    handleFeeProfileSearch,
    handleUpdateAccount,
    isFeeProfilesLoading: isFeeProfilesLoading || isFetching,
    isUpdatingFee,
    isReadOnly,
  };
}
