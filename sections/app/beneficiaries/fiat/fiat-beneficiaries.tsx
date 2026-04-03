"use client";

import { Box, Grid2 } from "@mui/material";
import {
  useDeleteBeneficiaryAccountMutation,
  useLazyGetBeneficiaryByIdQuery
} from "@root/services/app/beneficiaries/beneficiaries-api";
import { useRouter } from "next/navigation";
import React, { useCallback, useMemo, useState } from "react";
import dayjs from "dayjs";
import { paths } from "@root/path";
import { ApiRequestFlow, CustomPagination } from "@root/components";
import { ContainerGridLayout, ItemGridLayout, BoxLayout } from "@root/components/layouts";
import { CustomSkeleton } from "@root/components/skeletons";
// import BeneficiaryTabs from "./components/beneficiary-tabs";
import SearchAndFilter from "./components/search-and-filter";
import FilterDrawer from "./components/filter-drawer";
import BeneficiaryCard from "./components/beneficiary-card";
import BeneficiaryMenu from "./components/beneficiary-menu";
import DeleteModals from "./components/delete-modals";
import { useBeneficiariesFilters } from "./hooks/use-fiat-beneficiaries-filters";

const getSelectValue = (val: unknown): string =>
  typeof val === "string" ? val : (val as { label?: string })?.label ?? "";

const FiatBeneficiaries = () => {
  const router = useRouter();
  // const [activeTab, setActiveTab] = useState<"fiat" | "crypto">("fiat");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedBeneficiaryId, setSelectedBeneficiaryId] = useState<string | null>(null);
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);
  const [isDeleteAccountModalOpen, setIsDeleteAccountModalOpen] = useState(false);
  const [selectedAccountIdToDelete, setSelectedAccountIdToDelete] = useState<string | null>(null);

  const {
    isDrawerOpen,
    isLoadingFilterOptions,
    beneficiaryNameOptions,
    beneficiaryTypeOptions,
    currencyOptions,
    transferMethodOptions,
    transferMethodOptionsByCurrency,
    methods,
    handleOpenDrawer,
    handleCloseDrawer,
    searchValue,
    transformedBeneficiaries,
    isLoadingBeneficiaries,
    isFetchingBeneficiaries,
    isErrorBeneficiaries,
    isSuccessBeneficiaries,
    refetchBeneficiaries,
    handleSearchChange,
    handleResetFilter: handleResetFilterFromHook,
    handleApplyFilters: handleApplyFiltersFromHook,
    currentPage,
    totalPages,
    handlePageChange,
  } = useBeneficiariesFilters();

  const [getBeneficiaryById] = useLazyGetBeneficiaryByIdQuery();
  const [deleteBeneficiaryAccount, { isLoading: isDeletingAccount }] = useDeleteBeneficiaryAccountMutation();

  const handleMakePayment = useCallback(() => {
    router.push(paths.makePayment);
  }, [router]);

  const handleResetFilter = useCallback(() => {
    methods.reset();
    handleResetFilterFromHook();
  }, [methods, handleResetFilterFromHook]);

  const handleApplyFilters = useCallback(() => {
    const values = methods.getValues();
    const newFilters: {
      beneficiaryId?: string;
      beneficiaryName?: string;
      type?: string;
      currencyCode?: string;
      paymentMethodSlug?: string;
      dateFrom?: string;
      dateTo?: string;
    } = {};

    if (values.beneficiaryName) {
      const selectedOption = typeof values.beneficiaryName === "string" ? null : (values.beneficiaryName as { _id?: string }) ?? null;
      if (selectedOption?._id) {
        newFilters.beneficiaryId = String(selectedOption._id).trim();
      } else {
        const nameValue = getSelectValue(values.beneficiaryName);
        if (nameValue.trim()) newFilters.beneficiaryName = nameValue.trim();
      }
    }

    if (values.beneficiaryType) {
      const opt = values.beneficiaryType as { _id?: string } | undefined;
      const typeId = opt?._id ?? getSelectValue(values.beneficiaryType).trim().toUpperCase();
      if (typeId) newFilters.type = typeId;
    }

    if (values.currency) {
      const currencyValue = getSelectValue(values.currency);
      if (currencyValue.trim()) newFilters.currencyCode = currencyValue.trim().toUpperCase();
    }

    if (values.transferMethod) {
      const opt = values.transferMethod as { _id?: string } | undefined;
      const slug = opt?._id ?? getSelectValue(values.transferMethod).trim();
      if (slug) newFilters.paymentMethodSlug = slug;
    }

    if (values.dateCreated) {
      const dateRange = values.dateCreated as { startDate?: unknown; endDate?: unknown };
      const today = dayjs().endOf("day");

      let startDay = null;
      if (dateRange?.startDate) {
        const from = dayjs(dateRange.startDate instanceof Date ? dateRange.startDate : String(dateRange.startDate));
        if (from.isValid() && !from.isAfter(today)) startDay = from;
      }

      let endDay = null;
      if (dateRange?.endDate) {
        const end = dayjs(dateRange.endDate instanceof Date ? dateRange.endDate : String(dateRange.endDate));
        if (end.isValid() && !end.isAfter(today)) endDay = end;
      }

      if (startDay && !endDay) endDay = startDay;
      if (endDay && !startDay) startDay = endDay;

      if (startDay) {
        const fromStr = startDay.format("YYYY-MM-DD");
        if (fromStr) newFilters.dateFrom = `${fromStr}T00:00:00.000Z`;
      }
      if (endDay) {
        const toStr = endDay.format("YYYY-MM-DD");
        if (toStr) newFilters.dateTo = `${toStr}T23:59:59.999Z`;
      }
    }

    handleApplyFiltersFromHook(newFilters);
    handleCloseDrawer();
  }, [methods, handleApplyFiltersFromHook, handleCloseDrawer]);

  const handleMenuOpen = useCallback(
    (event: React.MouseEvent<HTMLElement>, beneficiaryId: string, accountId?: string | null) => {
      setAnchorEl(event.currentTarget);
      setSelectedBeneficiaryId(beneficiaryId);
      setSelectedAccountId(accountId ?? null);
    },
    []
  );

  const handleMenuClose = useCallback(() => {
    setAnchorEl(null);
    setSelectedBeneficiaryId(null);
    setSelectedAccountId(null);
  }, []);

  const handleView = useCallback(async () => {
    const beneficiaryId = selectedBeneficiaryId;
    const accountId = selectedAccountId;
    handleMenuClose();

    if (beneficiaryId) {
      const viewUrl = accountId
        ? `${paths.beneficiary.view}?id=${beneficiaryId}&accountId=${accountId}`
        : `${paths.beneficiary.view}?id=${beneficiaryId}`;
      try {
        await getBeneficiaryById({
          params: { beneficiaryId, ...(accountId && { accountId }) },
        }).unwrap();
      } finally {
        router.push(viewUrl);
      }
    } else {
      router.push(paths.beneficiary.view);
    }
  }, [selectedBeneficiaryId, selectedAccountId, getBeneficiaryById, router, handleMenuClose]);

  const handleDelete = useCallback(() => {
    if (selectedAccountId) {
      setSelectedAccountIdToDelete(selectedAccountId);
      setIsDeleteAccountModalOpen(true);
    }
    setAnchorEl(null);
  }, [selectedAccountId]);

  const handleCloseDeleteAccountModal = useCallback(() => {
    setIsDeleteAccountModalOpen(false);
    setSelectedAccountIdToDelete(null);
    setSelectedAccountId(null);
    setSelectedBeneficiaryId(null);
  }, []);

  const handleConfirmDeleteAccount = useCallback(async () => {
    if (!selectedAccountIdToDelete) {
      setIsDeleteAccountModalOpen(false);
      return;
    }

    try {
      await deleteBeneficiaryAccount({
        params: {
          beneficiaryAccountId: selectedAccountIdToDelete,
        },
      }).unwrap();
      await refetchBeneficiaries();
      setIsDeleteAccountModalOpen(false);
      setSelectedAccountIdToDelete(null);
    } catch {
      setIsDeleteAccountModalOpen(false);
      setSelectedAccountIdToDelete(null);
      setSelectedAccountId(null);
      setSelectedBeneficiaryId(null);
    }
  }, [selectedAccountIdToDelete, deleteBeneficiaryAccount, refetchBeneficiaries]);

  const { singleAccountBeneficiaries, multipleAccountBeneficiaries } = useMemo(() => {
    const single: typeof transformedBeneficiaries = [];
    const multiple: typeof transformedBeneficiaries = [];
    for (const b of transformedBeneficiaries) {
      const len = b.accounts?.length ?? 0;
      if (len <= 1) single.push(b);
      else multiple.push(b);
    }
    return { singleAccountBeneficiaries: single, multipleAccountBeneficiaries: multiple };
  }, [transformedBeneficiaries]);

  const customSkeletonComponent = useMemo(() => (
    <ContainerGridLayout
      customStyles={{
        width: "100%",
        my: 1,
      }}
      spacing={3}
    >
      {Array.from({ length: 4 }, (_, id) => (
        <ItemGridLayout
          key={`skeleton-${id}`}
          sm={6}
          md={6}
        >
          <BoxLayout
            customStyles={{
              p: 1,
              my: 1,
              width: "100%",
            }}
          >
            <CustomSkeleton
              height={80}
              width={"100%"}
            />
          </BoxLayout>
        </ItemGridLayout>
      ))}
    </ContainerGridLayout>
  ), []);

  return (
    <Box sx={{ width: "100%", px: { xs: 2, sm: 3, md: 0 } }}>
      {/* <BeneficiaryTabs activeTab={activeTab} onTabChange={setActiveTab} /> */}

      <SearchAndFilter
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        onFilterClick={handleOpenDrawer}
      />

      <FilterDrawer
        isDrawerOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        onApplyFilters={handleApplyFilters}

        onResetFilter={handleResetFilter}
        methods={methods}
        isLoadingFilterOptions={isLoadingFilterOptions}
        beneficiaryNameOptions={beneficiaryNameOptions}
        currencyOptions={currencyOptions}
        transferMethodOptions={transferMethodOptions}
        transferMethodOptionsByCurrency={transferMethodOptionsByCurrency}
        beneficiaryTypeOptions={beneficiaryTypeOptions}
      />

      <ApiRequestFlow
        showLoader={isLoadingBeneficiaries}
        hasError={isErrorBeneficiaries}
        hasNoData={isSuccessBeneficiaries && transformedBeneficiaries.length === 0}
        isRefetching={isFetchingBeneficiaries && !isLoadingBeneficiaries}
        errorButtonVisibility={true}
        errorButtonClick={() => refetchBeneficiaries()}
        errorMessage="Error loading beneficiaries. Please try again."
        noDataMessage="No beneficiaries found."
        gridLoader={{ xs: 12, sm: 6, md: 6 }}
        loadersLength={4}
        skeletonComponent={customSkeletonComponent}
      >
        {transformedBeneficiaries.length > 0 && (
          <Box sx={{ mt: { xs: 3, sm: 3 } }}>
            {singleAccountBeneficiaries.length > 0 && (
              <Grid2 container spacing={3} sx={{ mb: multipleAccountBeneficiaries.length > 0 ? 3 : 0 }}>
                {singleAccountBeneficiaries.map((beneficiary: any, index: number) => (
                  <Grid2 key={beneficiary.id} size={{ xs: 12, sm: 6, md: 6 }}>
                    <BeneficiaryCard
                      beneficiary={beneficiary}
                      index={index}
                      onMenuOpen={handleMenuOpen}
                    />
                  </Grid2>
                ))}
              </Grid2>
            )}

            {multipleAccountBeneficiaries.length > 0 && (
              <Grid2 container spacing={3}>
                {multipleAccountBeneficiaries.map((beneficiary: any, index: number) => (
                  <Grid2 key={beneficiary.id} size={{ xs: 12, sm: 6, md: 6 }}>
                    <BeneficiaryCard
                      beneficiary={beneficiary}
                      index={index}
                      onMenuOpen={handleMenuOpen}
                    />
                  </Grid2>
                ))}
              </Grid2>
            )}
          </Box>
        )}
      </ApiRequestFlow>

      {isSuccessBeneficiaries && transformedBeneficiaries.length > 0 && totalPages > 1 && (
        <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
          <CustomPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </Box>
      )}

      <BeneficiaryMenu
        anchorEl={anchorEl}
        onClose={handleMenuClose}
        onView={handleView}
        onDelete={handleDelete}
        onMakePayment={handleMakePayment}
        showDelete={!!selectedAccountId}
      />

      <DeleteModals
        isDeleteAccountModalOpen={isDeleteAccountModalOpen}
        onCloseDeleteAccountModal={handleCloseDeleteAccountModal}
        onConfirmDeleteAccount={handleConfirmDeleteAccount}
        isDeletingAccount={isDeletingAccount}
      />
    </Box>
  );
};

export default FiatBeneficiaries;

