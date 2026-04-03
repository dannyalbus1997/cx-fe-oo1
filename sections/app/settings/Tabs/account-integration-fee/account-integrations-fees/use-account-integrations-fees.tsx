"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { paths } from "@root/path";
import { PAGINATION } from "@shared/utils";
import type { AccountIntegrationFeeData } from "../account-integration-fees.interface";
import {
  useGetFeePlanQuery,
  useUpdateFeePlanMutation,
} from "@root/services/app/settings/account-integration-fee/account-integration-fee-api";

function useAccountIntegrationsFees() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [updateFeePlan, { isLoading: isUpdating }] = useUpdateFeePlanMutation();

  const limit = PAGINATION?.PAGE_LIMIT ?? 10;
  const offset = (currentPage - 1) * limit;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const {
    data: feePlanResponse,
    isLoading,
    isError,
    isSuccess,
  } = useGetFeePlanQuery({
    search: searchQuery || undefined,
    limit,
    offset,
  });


  const totalPages = feePlanResponse?.data?.meta?.pages ?? 1;

  const onPageChange = (page: number) => setCurrentPage(page);


  const handleView = (feePlan: AccountIntegrationFeeData) => {
    router?.push(
      `${paths?.settings?.FeePlan}?view-fee-plan&feePlanId=${feePlan?.id}`,
    );
  };

  const handleEdit = (feePlan: AccountIntegrationFeeData) => {
    router?.push(
      `${paths?.settings?.FeePlan}?edit-fee-plan&feePlanId=${feePlan?.id}`,
    );
  };

  const handleStatusToggle = async (id: number | string, checked: boolean) => {
    try {
      await updateFeePlan({ id, isActive: checked }).unwrap();
      toast.success("Fee plan status updated successfully");
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Failed to update fee plan status");
    }
  };

  return {
    searchQuery,
    setSearchQuery,
    handleView,
    handleEdit,
    handleStatusToggle,
    feePlanResponse,
    isLoading,
    isUpdating,
    isError,
    isSuccess,
    totalPages,
    currentPage,
    pageSize: limit,
    onPageChange,
  };
}

export default useAccountIntegrationsFees;
