"use client";

import { useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";

const LIST_LIMIT = 10;

export interface MassPayoutFilterValues {
  status?: string;
  currencyCode?: string;
  sourceAccountId?: string;
  transferMethodId?: string;
  startDate?: string;
  endDate?: string;
}

const useMassPayout = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filterValues, setFilterValues] = useState<MassPayoutFilterValues>({});
  const [page, setPage] = useState(1);
  const router = useRouter();

  const handleOpenFilterDrawer = () => {
    setIsFilterDrawerOpen(true);
  };

  const handleCloseFilterDrawer = () => {
    setIsFilterDrawerOpen(false);
  };

  const handleStartNewPayout = () => {
    router?.push(paths.massPayout.startNewPayout);
  };

  const applyFilters = useCallback((values: MassPayoutFilterValues) => {
    setFilterValues(values);
    setPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setFilterValues({});
  }, []);

  const listParams = useMemo(
    () => ({
      limit: LIST_LIMIT,
      offset: (page - 1) * LIST_LIMIT,
      search: search.trim() || undefined,
      status: filterValues.status || undefined,
      currencyCode: filterValues.currencyCode || undefined,
      sourceAccountId: filterValues.sourceAccountId || undefined,
      transferMethodId: filterValues.transferMethodId || undefined,
      startDate: filterValues.startDate || undefined,
      endDate: filterValues.endDate || undefined,
    }),
    [
      page,
      search,
      filterValues.status,
      filterValues.currencyCode,
      filterValues.sourceAccountId,
      filterValues.transferMethodId,
      filterValues.startDate,
      filterValues.endDate,
    ],
  );

  return {
    activeTabIndex,
    setActiveTabIndex,
    isFilterDrawerOpen,
    handleOpenFilterDrawer,
    handleCloseFilterDrawer,
    handleStartNewPayout,
    search,
    setSearch,
    filterValues,
    applyFilters,
    resetFilters,
    listParams,
    page,
    setPage,
    limit: LIST_LIMIT,
  };
};

export default useMassPayout;
