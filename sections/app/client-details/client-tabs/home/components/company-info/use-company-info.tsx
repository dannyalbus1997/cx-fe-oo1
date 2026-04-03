"use client";

import dayjs from "dayjs";
import toast from "react-hot-toast";
import { useUpdateApplicantStatusMutation } from "@root/services/app/accounts-api/accounts-api";
import type { CompanyAccountStatus, ChipType } from "./company-info.interface";
import type {
  DropdownButtonCloseMenuI,
  DropdownOptionI,
} from "@root/components/dropdown-button/dropdown-button.interface";

const COMPANY_ACCOUNT_STATUS_OPTIONS: CompanyAccountStatus[] = [
  "Under Review",
  "Active",
  "Freezing Order",
  "Blocked",
  "Offboarded",
];

export const useCompanyInfo = (companyId?: string) => {
  const [updateApplicantStatus, { isLoading: isUpdatingStatus }] =
    useUpdateApplicantStatusMutation();

  const formatDate = (date: string | null | undefined): string => {
    if (!date) return "N/A";
    try {
      return dayjs(date).format("DD-MMM-YYYY HH:mm");
    } catch {
      return "N/A";
    }
  };

  const getStatusChipType = (status: string): ChipType => {
    const statusLower = status?.toLowerCase();
    if (statusLower === "approved" || statusLower === "active" || statusLower === "completed") {
      return "success";
    }
    if (statusLower === "pending" || statusLower === "in progress") {
      return "warning";
    }
    if (statusLower === "rejected" || statusLower === "not started" || statusLower === "inactive") {
      return "error";
    }
    return "default";
  };

  const getRiskTypeChipType = (riskType: string): ChipType => {
    const riskLower = riskType?.toLowerCase();
    if (riskLower === "low") return "success";
    if (riskLower === "medium") return "warning";
    if (riskLower === "high") return "error";
    return "default";
  };

  const handleCompanyAccountStatusChange = async (
    companyAccountStatus: string,
    closeMenu: DropdownButtonCloseMenuI
  ) => {
    if (!companyId) {
      toast.error("Company ID is missing");
      return;
    }
    try {
      await updateApplicantStatus({
        companyId,
        companyAccountStatus,
      }).unwrap();
      toast.success("Company account status updated successfully");
      closeMenu();
    } catch (error: any) {
      const message =
        error?.data?.message ?? error?.message ?? "Failed to update status";
      toast.error(message);
    }
  };

  const statusDropdownOptions: DropdownOptionI[] =
    COMPANY_ACCOUNT_STATUS_OPTIONS.map(
      (title: CompanyAccountStatus, index: number) => ({
      id: String(index),
      _id: title,
      title,
      handleClick: (closeMenu: DropdownButtonCloseMenuI) =>
        handleCompanyAccountStatusChange(title, closeMenu),
    })
  );

  return {
    formatDate,
    statusDropdownOptions,
    isUpdatingStatus,
    getStatusChipType,
    getRiskTypeChipType,
  };
};

