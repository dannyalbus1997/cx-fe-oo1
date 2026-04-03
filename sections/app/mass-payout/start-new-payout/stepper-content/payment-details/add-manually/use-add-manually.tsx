"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useFormContext } from "react-hook-form";
import { FEES } from "./add-manually.data";
import type { Beneficiary } from "./add-manually.interface";

export function useAddManually() {
  const { watch, setValue } = useFormContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [amounts, setAmounts] = useState<Record<string, string>>({});

  const selectedBeneficiariesDetails = (watch("selectedBeneficiariesDetails") || []) as Beneficiary[];

  const filteredBeneficiaries = useMemo(() => {
    if (!selectedBeneficiariesDetails?.length) return [];

    const seen = new Set<string>();
    const list = selectedBeneficiariesDetails.filter((b) => {
      if (!b?.id || seen.has(b.id)) return false;
      seen.add(b.id);
      return true;
    });
    if (!searchQuery.trim()) return list;

    const query = searchQuery.toLowerCase();
    return list.filter(
      (beneficiary) =>
        (beneficiary.name ?? "").toLowerCase().includes(query) ||
        (beneficiary.bankName ?? "").toLowerCase().includes(query) ||
        (beneficiary.location ?? "").toLowerCase().includes(query) ||
        (beneficiary.accountNumber ?? "").includes(query)
    );
  }, [searchQuery, selectedBeneficiariesDetails]);

  useEffect(() => {
    setValue("beneficiaryAmounts", amounts);
  }, [amounts, setValue]);

  const handleAmountChange = useCallback((beneficiaryId: string, value: string) => {
    setAmounts((prev) => ({
      ...prev,
      [beneficiaryId]: value,
    }));
  }, []);

  const handleDelete = useCallback(
    (beneficiaryId: string) => {
      setAmounts((prev) => {
        const newAmounts = { ...prev };
        delete newAmounts[beneficiaryId];
        return newAmounts;
      });
      const currentDetails = (watch("selectedBeneficiariesDetails") || []) as Beneficiary[];
      const currentIds = (watch("selectedBeneficiaries") || []) as string[];
      setValue(
        "selectedBeneficiariesDetails",
        currentDetails.filter((d) => d?.id !== beneficiaryId)
      );
      setValue(
        "selectedBeneficiaries",
        currentIds.filter((id) => id !== beneficiaryId)
      );
    },
    [watch, setValue]
  );

  const subtotal = useMemo(() => {
    return Object.values(amounts).reduce((sum, amount) => {
      const numAmount = parseFloat(amount) || 0;
      return sum + numAmount;
    }, 0);
  }, [amounts]);

  const total = subtotal + FEES;

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  return {
    amounts,
    filteredBeneficiaries,
    handleAmountChange,
    handleDelete,
    subtotal,
    fees: FEES,
    total,
    handleSearch,
  };
}
