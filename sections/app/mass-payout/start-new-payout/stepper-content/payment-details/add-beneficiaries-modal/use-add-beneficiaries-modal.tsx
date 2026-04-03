"use client";
import { useCallback, useMemo, useState } from "react";
import toast from "react-hot-toast";
import type { BeneficiaryAccountRecord, BeneficiaryOption } from "./add-beneficiaries-modal.interface";
import type { AddBeneficiariesModalProps } from "./add-beneficiaries-modal.interface";
import { FEES } from "./add-beneficiaries-modal.data";
import { PAGINATION } from "@root/utils";
import {
  useGetMassPayoutBeneficiariesAccountsQuery,
  usePostMassPayoutBeneficiariesMutation,
} from "@root/services/app/mass-payout/mass-payout-api";

function mapRecordToOption(record: BeneficiaryAccountRecord): BeneficiaryOption {
  return {
    id: record?.id,
    name: record?.bankAccountHolderName ?? "",
    accountNumber: record?.accountNumber ?? record?.iban ?? "",
    country: record?.bankCountry ?? "",
    bankName: record?.bankName ?? "",
    iban: record?.iban ?? null,
    bicSwift: record?.bicSwift ?? null,
    bankAddress: record?.bankAddress ?? null,
    bankCity: record?.bankCity ?? null,
    bankPostCode: record?.bankPostCode ?? null,
    currencyCode: record?.currencyCode ?? null,
  };
}

const REQUIRED_FALLBACK = "-";

function buildPostBody(option: BeneficiaryOption, amount: string): Record<string, string> {
  const nameParts = (option?.name ?? "").trim().split(/\s+/);
  const firstName = nameParts[0] ?? REQUIRED_FALLBACK;
  const lastName = nameParts.slice(1).join(" ").trim() || REQUIRED_FALLBACK;
  return {
    firstName,
    lastName,
    currency: option?.currencyCode ?? "",
    accountNumber: option?.accountNumber ?? "",
    iban: (option?.iban ?? "").trim() || REQUIRED_FALLBACK,
    swiftBic: (option?.bicSwift ?? "").trim() || REQUIRED_FALLBACK,
    address: (option?.bankAddress ?? "").trim() || REQUIRED_FALLBACK,
    city: (option?.bankCity ?? "").trim() || REQUIRED_FALLBACK,
    postCode: (option?.bankPostCode ?? "").trim() || REQUIRED_FALLBACK,
    country: option?.country ?? "",
    amount: amount || "0",
  };
}

export function useAddBeneficiariesModal({
  onClose,
  onAdd,
  beneficiaryOptions = [],
  massPayoutId,
}: AddBeneficiariesModalProps) {
  const [selectedBeneficiaries, setSelectedBeneficiaries] = useState<BeneficiaryOption[]>([]);
  const [addedBeneficiaries, setAddedBeneficiaries] = useState<BeneficiaryOption[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [amounts, setAmounts] = useState<Record<string, string>>({});

  const [postBeneficiaries] = usePostMassPayoutBeneficiariesMutation();
  const { data: beneficiariesResponse } = useGetMassPayoutBeneficiariesAccountsQuery({
    params: {
      offset: PAGINATION?.CURRENT_PAGE,
      limit: PAGINATION?.PAGE_LIMIT,
      search: searchQuery,
    },
  });
  const beneficiaryOptionsFromApi = useMemo(() => {
    const raw = beneficiariesResponse?.data;
    const records = Array.isArray(raw) ? raw : (raw as { records?: BeneficiaryAccountRecord[] })?.records;
    if (!Array.isArray(records)) return [];
    return records.map((r: BeneficiaryAccountRecord) => mapRecordToOption(r));
  }, [beneficiariesResponse?.data]);

  const options = (beneficiaryOptionsFromApi?.length > 0 ? beneficiaryOptionsFromApi : beneficiaryOptions) ?? [];

  const handleClose = useCallback(() => {
    setSelectedBeneficiaries([]);
    setAddedBeneficiaries([]);
    setSearchQuery("");
    setAmounts({});
    onClose();
  }, [onClose]);

  const handleAddFromPaper = useCallback(() => {
    if (selectedBeneficiaries?.length === 0) return;
    setAddedBeneficiaries((prev) => {
      const ids = new Set(prev.map((b) => b?.id));
      const newOnes = selectedBeneficiaries?.filter((b) => b?.id != null && !ids.has(b.id)) ?? [];
      return [...prev, ...newOnes];
    });
    setSelectedBeneficiaries([]);
  }, [selectedBeneficiaries]);

  const handleAdd = useCallback(async () => {
    const toSubmit = addedBeneficiaries?.length > 0 ? addedBeneficiaries : selectedBeneficiaries;
    const list = toSubmit ?? [];

    if (massPayoutId && list.length > 0) {
      try {
        await Promise.all(
          list.map((b) =>
            postBeneficiaries({
              id: massPayoutId,
              body: buildPostBody(b, amounts[b.id] ?? ""),
            }).unwrap()
          )
        );
        toast.success("Beneficiaries added successfully");
      } catch (err: any) {
        toast.error(err?.data?.message ?? "Failed to add beneficiaries");
        return;
      }
    }

    onAdd(list);
    handleClose();
  }, [addedBeneficiaries, selectedBeneficiaries, amounts, massPayoutId, postBeneficiaries, onAdd, handleClose]);

  const handleSelectionChange = useCallback((newValue: BeneficiaryOption[] | null) => {
    setSelectedBeneficiaries(newValue ?? []);
  }, []);

  const displayedBeneficiaries = useMemo(() => {
    const list = (addedBeneficiaries?.length ?? 0) > 0 ? addedBeneficiaries ?? [] : selectedBeneficiaries ?? [];
    if (!searchQuery.trim()) return list;
    const query = searchQuery.toLowerCase();
    return list.filter(
      (b) =>
        b?.name?.toLowerCase().includes(query) ||
        b?.bankName?.toLowerCase().includes(query) ||
        b?.country?.toLowerCase().includes(query) ||
        b?.accountNumber?.includes(query)
    );
  }, [addedBeneficiaries, selectedBeneficiaries, searchQuery]);

  const handleAmountChange = useCallback((beneficiaryId: string, value: string) => {
    setAmounts((prev) => ({ ...prev, [beneficiaryId]: value }));
  }, []);

  const handleDelete = useCallback((beneficiaryId: string) => {
    setAddedBeneficiaries((prev) => prev.filter((b) => b?.id !== beneficiaryId));
    setAmounts((prev) => {
      const next = { ...prev };
      delete next[beneficiaryId];
      return next;
    });
  }, []);

  const subtotal = useMemo(
    () =>
      Object.values(amounts).reduce((sum, amount) => sum + (parseFloat(amount) || 0), 0),
    [amounts]
  );

  const total = subtotal + FEES;

  return {
    displayedBeneficiaries,
    selectedBeneficiaries,
    handleSelectionChange,
    addedBeneficiaries,
    handleAddFromPaper,
    handleAmountChange,
    beneficiaryOptions: options,
    setSearchQuery,
    handleDelete,
    searchQuery,
    handleClose,
    fees: FEES,
    handleAdd,
    subtotal,
    amounts,
    total,
  };
}
