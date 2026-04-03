"use client";

import { useCallback, useMemo, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { paths } from "@root/path";
import type { DropdownOptionI } from "@root/components/dropdown-button/dropdown-button.interface";
import type { CryptoBeneficiary } from "./crypto-beneficiary.interface";
import type { CryptoBeneficiaryFilterFormValues } from "./crypto-beneficiary-filter/crypto-beneficiary-filter.interface";
import {
  useGetCryptoBeneficiariesQuery,
  useDeleteCryptoBeneficiaryMutation,
} from "@services/app/crypto-beneficiaries-api";

const useCryptoBeneficiary = () => {
  const router = useRouter();
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [filterParams, setFilterParams] = useState<{
    beneficiaryName?: string;
    coin?: string;
    network?: string;
    createdAt?: string;
  }>({});
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [beneficiaryToDelete, setBeneficiaryToDelete] =
    useState<CryptoBeneficiary | null>(null);
  const [walletToDelete, setWalletToDelete] = useState<string | null>(null);

  const { data, isLoading, isError, error } = useGetCryptoBeneficiariesQuery({
    limit: 10,
    offset: 0,
    meta: true,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...filterParams,
  });

  const [deleteCryptoBeneficiary] = useDeleteCryptoBeneficiaryMutation();

  const beneficiaries = useMemo(() => {
    return data?.data?.records ?? [];
  }, [data]);

  const handleNavigateToAddBeneficiary = useCallback(() => {
    router.push(paths.beneficiary.addCrypto);
  }, [router]);

  const handleAddAnotherWallet = useCallback(
    (beneficiaryId: string) => {
      const found = beneficiaries.find((b) => b.id === beneficiaryId);
      const firstName = found?.firstName ?? "";
      const lastName = found?.lastName ?? "";
      const params = new URLSearchParams({
        beneficiaryId,
        firstName,
        lastName,
      });
      router.push(`${paths.beneficiary.addCrypto}?${params.toString()}`);
    },
    [beneficiaries, router],
  );

  const handleDeleteRequest = useCallback((beneficiary: CryptoBeneficiary) => {
    setBeneficiaryToDelete(beneficiary);
  }, []);

  const handleCloseDeleteAlert = useCallback(() => {
    setBeneficiaryToDelete(null);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (beneficiaryToDelete?.id) {
      try {
        await deleteCryptoBeneficiary({ id: beneficiaryToDelete.id }).unwrap();
        toast.success("Beneficiary deleted successfully");
      } catch (err: any) {
        const message =
          err?.data?.message ?? err?.message ?? "Failed to delete beneficiary";
        toast.error(message);
      }
    }
    setBeneficiaryToDelete(null);
  }, [beneficiaryToDelete, deleteCryptoBeneficiary]);

  // Wallet-specific delete handling
  const handleDeleteWallet = useCallback((walletId: string) => {
    setWalletToDelete(walletId);
  }, []);

  const handleConfirmDeleteWallet = useCallback(async () => {
    if (walletToDelete) {
      try {
        await deleteCryptoBeneficiary({ id: walletToDelete }).unwrap();
        toast.success("Wallet deleted successfully");
      } catch (err: any) {
        const message =
          err?.data?.message ?? err?.message ?? "Failed to delete wallet";
        toast.error(message);
      }
    }
    setWalletToDelete(null);
  }, [walletToDelete, deleteCryptoBeneficiary]);

  const handleCloseDeleteWalletAlert = useCallback(() => {
    setWalletToDelete(null);
  }, []);

  const handleViewWallet = useCallback(
    (walletId: string) => {
      router.push(`${paths.beneficiary.viewCrypto(walletId)}`);
    },
    [router],
  );

  const getDropdownOptions = useCallback(
    (beneficiary: CryptoBeneficiary): DropdownOptionI[] => [
      {
        id: "1",
        title: "View",
        handleClick: (closeMenu) => {
          closeMenu?.();
          router.push(`${paths.beneficiary.viewCrypto(beneficiary.id)}`);
        },
      },
      {
        id: "2",
        title: "Delete",
        handleClick: (closeMenu) => {
          closeMenu?.();
          handleDeleteRequest(beneficiary);
        },
      },
      {
        id: "3",
        title: "Make Payment",
        handleClick: (closeMenu) => {
          closeMenu?.();
          router.push(paths.crypto(beneficiary.id, "BeneficiaryCrypto"));
        },
      },
    ],
    [handleDeleteRequest, router],
  );

  const handleSearchChange = useCallback((value: string) => {
    setSearchValue(value);
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = setTimeout(() => {
      setDebouncedSearch(value.trim());
    }, 400);
  }, []);

  const handleApplyFilter = useCallback((values: CryptoBeneficiaryFilterFormValues) => {
    setFilterParams({
      ...(values.beneficiaryName?.trim() && { beneficiaryName: values.beneficiaryName.trim() }),
      ...(values.coin?._id && { coin: values.coin._id }),
      ...(values.network?._id && { network: values.network._id }),
      ...(values.createdAt && { createdAt: new Date(values.createdAt).toISOString() }),
    });
  }, []);

  const handleResetFilter = useCallback(() => {
    setFilterParams({});
  }, []);

  const handleOpenFilterDrawer = (): void => {
    setIsFilterDrawerOpen(true);
  };
  const handleCloseFilterDrawer = (): void => {
    setIsFilterDrawerOpen(false);
  };

  return {
    searchValue,
    handleSearchChange,
    beneficiaries,
    beneficiaryToDelete,
    walletToDelete,
    handleNavigateToAddBeneficiary,
    handleAddAnotherWallet,
    handleApplyFilter,
    handleResetFilter,
    getDropdownOptions,
    handleCloseDeleteAlert,
    handleConfirmDelete,
    handleDeleteWallet,
    handleConfirmDeleteWallet,
    handleCloseDeleteWalletAlert,
    handleViewWallet,
    isFilterDrawerOpen,
    handleOpenFilterDrawer,
    handleCloseFilterDrawer,
    isLoading,
    isError,
    error,
  };
};

export default useCryptoBeneficiary;
