"use client";

import { useState, useMemo } from "react";
import toast from "react-hot-toast";
import type { AssignToFormData } from "./modal/assign-manager-modal";
import type { CompanyData } from "../account-information/account-information.interface";
import { useRemoveAccountManagerMutation, useAssignAccountManagerMutation } from "@root/services/app/companies/companies.api";

interface AccountManagerItem {
  id: string;
  name: string;
  role: string;
  email: string;
  status: string;
}

export const useAccountManager = (companyInfo?: CompanyData) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAssignButton, setShowAssignButton] = useState(false);
  const [removeAccountManager, { isLoading: isRemovingAccountManager }] = useRemoveAccountManagerMutation();
  const [assignAccountManager, { isLoading: isAssigningAccountManager }] = useAssignAccountManagerMutation();

  const accountManagers = useMemo<AccountManagerItem[]>(() => {
    if (!companyInfo?.accountManager) {
      return [];
    }
    const manager = companyInfo.accountManager;
    return [
      {
        id: manager.id,
        name: `${manager.firstName} ${manager.lastName}`,
        role: manager.role.name,
        email: manager.email,
        status: "Remove",
      },
    ];
  }, [companyInfo?.accountManager]);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleRemoveAccountManager = async () => {
    if (!companyInfo?.id) {
      return;
    }
    try {
      setIsLoading(true);
      const response = await removeAccountManager(companyInfo.id).unwrap();
      toast.success(response?.message || "Account manager removed successfully");
      setShowAssignButton(true);
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message || "Failed to remove account manager. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAssignManager = async (data: AssignToFormData) => {
    if (!companyInfo?.id || !data.assignTo?.id) {
      toast.error("Company ID and Account Manager are required");
      return;
    }

    try {
      setIsLoading(true);
      const response = await assignAccountManager({
        companyId: companyInfo.id,
        accountManagerId: data.assignTo.id,
        accountManagerReason: data.reasonForChange || undefined,
      }).unwrap();
      
      toast.success(response?.message || "Account manager assigned successfully");
      handleCloseModal();
      setShowAssignButton(false);
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message || "Failed to assign account manager. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    accountManagers,
    isModalOpen,
    isLoading: isLoading || isRemovingAccountManager || isAssigningAccountManager,
    showAssignButton,
    handleOpenModal,
    handleCloseModal,
    handleRemoveAccountManager,
    handleAssignManager,
  };
};

