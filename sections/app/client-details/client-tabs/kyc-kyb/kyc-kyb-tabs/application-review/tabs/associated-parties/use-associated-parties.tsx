"use client";

import { useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import { getAssociatedPartiesColumns } from "./associated-parties.data";
import {
  useGetAssociatedPartiesQuery,
  useDeleteAssociatedPartyMutation,
} from "@root/services/app/accounts-api/accounts-api";


export const useAssociatedPartiesTable = (applicantId: string) => {

  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeletingParty, setIsDeletingParty] = useState(false);
  const [selectedPartyId, setSelectedPartyId] = useState<string | null>(null);

  const [deleteAssociatedParty] = useDeleteAssociatedPartyMutation();

  const { data: associatedPartiesData, isLoading, isError, isSuccess, isFetching } = useGetAssociatedPartiesQuery({
    search: searchValue,
    applicantId : applicantId,
  });

  const totalPages = associatedPartiesData?.data?.meta?.pages;

  const onPageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const onSearchChange = useCallback((value: string) => {
    setSearchValue(value);
  }, []);

  const handleOpenDeleteModal = useCallback((partyId: string) => {
    setSelectedPartyId(partyId);
    setIsDeleteModalOpen(true);
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    setIsDeleteModalOpen(false);
    setSelectedPartyId(null);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!selectedPartyId) return;

    setIsDeletingParty(true);
    try {
      await deleteAssociatedParty({ companyApplicantId: applicantId, beneficiaryId: selectedPartyId }).unwrap();
      toast.success("Associated party deleted successfully");
      handleCloseDeleteModal();
    } catch (error: any) {
      const message = error?.data?.message ?? error?.message ?? "Failed to delete associated party";
      toast.error(message);
    } finally {
      setIsDeletingParty(false);  
    }
  }, [selectedPartyId, applicantId, deleteAssociatedParty, handleCloseDeleteModal]);

  return {
    searchValue,
    onSearchChange,
    columns: getAssociatedPartiesColumns(handleOpenDeleteModal),
    associatedPartiesData,
    isLoading,
    isError,
    isSuccess,
    isFetching,
    totalPages,
    currentPage,
    onPageChange,
    isDeleteModalOpen,
    handleCloseDeleteModal,
    handleConfirmDelete,
    isDeletingParty,
    selectedPartyId,
  };
};
