"use client";
import { useState, useCallback, useMemo } from "react";
import toast from "react-hot-toast";
import type { BeneficiaryOption, BeneficiaryTableDataItem, MassPayoutBeneficiaryRecord } from "./payment-details.interface";
import {
  useGetMassPayoutBeneficiariesQuery,
  useDeleteMassPayoutBeneficiaryMutation,
} from "@root/services/app/mass-payout/mass-payout-api";
import { PAGINATION } from "@root/utils";

const usePaymentDetails = (massPayoutId: string) => {
  const totalPages = 3;
  const [params, setParams] = useState<{ search: string; limit: number; offset: number }>({
    search: "",
    limit: PAGINATION?.PAGE_LIMIT,
    offset: PAGINATION?.CURRENT_PAGE,
  });
  const [isAddBeneficiaryModalOpen, setIsAddBeneficiaryModalOpen] = useState(false);
  const [isEditBeneficiaryModalOpen, setIsEditBeneficiaryModalOpen] = useState(false);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<MassPayoutBeneficiaryRecord | null>(null);
  const [beneficiaryToDelete, setBeneficiaryToDelete] = useState<MassPayoutBeneficiaryRecord | null>(null);
  const [selectedBeneficiariesForModal, setSelectedBeneficiariesForModal] = useState<BeneficiaryOption[]>([]);
  const [deleteBeneficiary, { isLoading: isDeletingBeneficiary }] = useDeleteMassPayoutBeneficiaryMutation();

  const { data: beneficiariesData, isLoading, isError, isSuccess, isFetching } = useGetMassPayoutBeneficiariesQuery(
    { id: massPayoutId, params: { page: params?.offset, limit: params?.limit, search: params?.search } },
    { skip: !massPayoutId }
  );

  const beneficiariesDataList = useMemo<MassPayoutBeneficiaryRecord[]>(
    () => (beneficiariesData?.data?.records ?? []) as MassPayoutBeneficiaryRecord[],
    [beneficiariesData?.data?.records]
  );

  const canContinueFromPaymentDetails = useMemo(
    () =>
      !isLoading &&
      beneficiariesDataList.length > 0 &&
      beneficiariesDataList.every((r) => r?.isValid === true),
    [isLoading, beneficiariesDataList]
  );

  const cardsStats = beneficiariesData?.data?.summary ?? null;

  const handleSearch = useCallback((value: string): void => {
    setParams((prev) => ({
      ...prev,
      search: value,
      offset: PAGINATION?.CURRENT_PAGE,
    }));
  }, []);


  const handleAddBeneficiaries = useCallback((selectedBeneficiaries: BeneficiaryOption[]) => {
    setSelectedBeneficiariesForModal(selectedBeneficiaries);
    setIsAddBeneficiaryModalOpen(false);
  }, []);

  const handleOpenEditBeneficiaryModal = useCallback((beneficiary: BeneficiaryTableDataItem | MassPayoutBeneficiaryRecord) => {
    setSelectedBeneficiary(beneficiary as MassPayoutBeneficiaryRecord);
    setIsEditBeneficiaryModalOpen(true);
  }, []);

  const handleCloseEditBeneficiaryModal = useCallback(() => {
    setIsEditBeneficiaryModalOpen(false);
    setSelectedBeneficiary(null);
  }, []);

  const handleUpdateBeneficiary = useCallback(() => {
    setIsEditBeneficiaryModalOpen(false);
    setSelectedBeneficiary(null);
  }, []);


  const handleConfirmDelete = useCallback(async () => {
    if (!beneficiaryToDelete?.rowId) return;
    try {
      await deleteBeneficiary({
        id: massPayoutId,
        beneficiaryId: beneficiaryToDelete?.rowId,
      })?.unwrap();
      toast?.success("Beneficiary deleted successfully");
      setBeneficiaryToDelete(null);
    } catch (error: any) {
      toast?.error(error?.data?.message ?? "Failed to delete beneficiary");
    }
  }, [beneficiaryToDelete, deleteBeneficiary, massPayoutId]);

  return {
    isError,
    isSuccess,
    isLoading,
    cardsStats,
    isFetching,
    totalPages,
    handleSearch,
    selectedBeneficiary,
    beneficiaryToDelete,
    handleConfirmDelete,
    beneficiariesDataList,
    isDeletingBeneficiary,
    handleAddBeneficiaries,
    setBeneficiaryToDelete,
    handleUpdateBeneficiary,
    isAddBeneficiaryModalOpen,
    isEditBeneficiaryModalOpen,
    massPayoutId,
    setIsAddBeneficiaryModalOpen,
    canContinueFromPaymentDetails,
    selectedBeneficiariesForModal,
    handleOpenEditBeneficiaryModal,
    handleCloseEditBeneficiaryModal,
  };
};

export default usePaymentDetails;
