"use client";

import { useState, useCallback, useMemo } from "react";
import type { PaymentsListTableDataItem } from "./payments-list-table.interface";
import {
  useGetPaymentSchedulersQuery,
  usePatchPaymentSchedulerActiveMutation,
  useDeletePaymentSchedulerMutation,
} from "@root/services/app/payment-schedulers/payment-schedulers-api";
import { useGetServiceProviderPaymentMethodsQuery } from "@root/services/app/service-provider/service-provider-api";
import toast from "react-hot-toast";
import { useTheme, useMediaQuery } from "@mui/material";

const usePaymentsListTable = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const [params, setParams] = useState({
    limit: 10,
    offset: 0,
    search: "",
    paymentFrequency: undefined as string | undefined,
    transferMethod: undefined as string | undefined,
    isActive: undefined as boolean | undefined,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"view" | "edit">("view");
  const [selectedId, setSelectedId] = useState<string | number | null>(null);
  const [selectedRow, setSelectedRow] = useState<PaymentsListTableDataItem | null>(null);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const queryParams = useMemo(
    () => ({
      limit: params.limit,
      offset: params.offset,
      ...(params.search && { search: params.search }),
      ...(params.paymentFrequency && { paymentFrequency: params.paymentFrequency }),
      ...(params.transferMethod?.trim() && { transferMethod: params.transferMethod.trim() }),
      ...(params.isActive !== undefined && { isActive: params.isActive }),
    }),
    [params.limit, params.offset, params.search, params.paymentFrequency, params.transferMethod, params.isActive]
  );

  const { data: transactionData, isLoading, isError, isFetching, isSuccess } =
    useGetPaymentSchedulersQuery(queryParams);

  const { data: paymentMethodsResponse } = useGetServiceProviderPaymentMethodsQuery({
    params: { currencyCode: "" },
  });
  const transferMethodIdToSlug = useMemo(() => {
    const map = new Map<string, string>();
    const records = paymentMethodsResponse?.data?.records ?? [];
    for (const pm of records as any[]) {
      if (pm?.id && pm?.slug) map.set(String(pm.id).trim(), String(pm.slug).trim());
    }
    return map;
  }, [paymentMethodsResponse]);

  const getCurrencyCodeForFlag = useCallback((row?: any): string | null => {
    const methodId = row?.paymentDetails?.transferMethodId ? String(row.paymentDetails.transferMethodId).trim() : "";
    const slug = methodId ? transferMethodIdToSlug.get(methodId) : undefined;
    if (slug && /_EUR$/i.test(slug)) return "EUR";
    if (slug && /_GBP$/i.test(slug)) return "GBP";
    return row?.paymentDetails?.currencyCode ?? null;
  }, [transferMethodIdToSlug]);

  const { currentPage, totalPages } = useMemo(() => {
    const currentPage = transactionData?.data?.meta?.page ?? 1;
    const totalPages = transactionData?.data?.meta?.pages ?? 1;
    return { currentPage, totalPages };
  }, [transactionData]);
  const [patchPaymentSchedulerActive] = usePatchPaymentSchedulerActiveMutation();
  const [deletePaymentScheduler] = useDeletePaymentSchedulerMutation();
  const handlePageChange = (page: number) => {
    setParams((prev) => ({
      ...prev,
      offset: (page - 1) * prev.limit,
    }));
  };
  const handleSearch = (search: string) => {
    setParams((prev) => ({ ...prev, search, offset: 0 }));
  };
  const handleSearchChange = () => {
    setParams((prev) => ({ ...prev, offset: 0 }));
  };
  const handleToggleActive = async (id: number | string, newValue: boolean) => {
    try {
      await patchPaymentSchedulerActive({
        id: String(id),
        isActive: newValue,
      }).unwrap();
      toast.success("Scheduled payment status updated successfully");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update scheduled payment status");
    }
  };
  const handleApplyFilters = (filters: any) => {
    const selected = filters?.transferMethod;
    const transferMethod =
      typeof selected === "string"
        ? selected.trim()
        : (selected && typeof selected === "object" && selected._id != null)
            ? String(selected._id).trim()
            : undefined;
    setParams((prev) => ({
      ...prev,
      offset: 0,
      paymentFrequency: filters?.paymentFrequency?.label,
      transferMethod,
      isActive: filters?.active?.value,
    }));
  };
  const handleResetFilters = () => {
    setParams((prev) => ({
      ...prev,
      offset: 0,
      paymentFrequency: undefined,
      transferMethod: undefined,
      isActive: undefined,
    }));
  };
  const handleView = useCallback((id: string | number, row?: PaymentsListTableDataItem) => {
    setSelectedId(id);
    setSelectedRow(row ?? null);
    setModalMode("view");
    setIsModalOpen(true);
  }, []);
  const handleEdit = useCallback((id: string | number, row?: PaymentsListTableDataItem) => {
    setSelectedId(id);
    setSelectedRow(row ?? null);
    setModalMode("edit");
    setIsModalOpen(true);
  }, []);
  const handleDeleteClick = useCallback((id: string | number) => {
    setSelectedId(id);
    setIsDeleteAlertOpen(true);
  }, []);
  const handleConfirmDelete = useCallback(async () => {
    if (!selectedId) return;
    try {
      await deletePaymentScheduler(String(selectedId)).unwrap();
      toast.success("Scheduled payment deleted successfully");
      setIsDeleteAlertOpen(false);
      setSelectedId(null);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete scheduled payment");
    }
  }, [selectedId, deletePaymentScheduler]);
  return {
    params,
    currentPage,
    totalPages,
    handlePageChange,
    handleSearch,
    handleSearchChange,
    handleToggleActive,
    handleApplyFilters,
    handleResetFilters,
      transactionData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    isModalOpen,
    setIsModalOpen,
    modalMode,
    selectedId,
    selectedRow,
    setSelectedRow,
    handleView,
    handleEdit,
    handleDeleteClick,
    handleConfirmDelete,
    isDeleteAlertOpen,
    setIsDeleteAlertOpen,
    isFilterDrawerOpen,
    setIsFilterDrawerOpen,
    columnParams: {
      handleToggleActive,
      handleView,
      handleEdit,
      handleDeleteClick,
      getCurrencyCodeForFlag,
    },
    isSmallScreen,
  };
};

export default usePaymentsListTable;

