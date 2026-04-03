"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  useGetCaseStatisticsQuery,
  useGetCasesQuery,
} from "@root/services/app/cases-api/cases-api";
import { getCasesCardConfig } from "./cases.data";
import type { CaseRow } from "./cases.data";
import type { CasesFilterForm } from "./cases.data";

const DEFAULT_FILTERS: CasesFilterForm = {
  status: null,
  type: null,
  dateFrom: null,
  dateTo: null,
  assignedTo: null,
  relatedTo: null,
};

export function useCasesTab() {
  const {
    data,
    isLoading: isStatisticsLoading,
    isError: isStatisticsError,
    refetch: refetchStatistics,
  } = useGetCaseStatisticsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isAddCaseModalOpen, setIsAddCaseModalOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<CasesFilterForm>(DEFAULT_FILTERS);

  const filterMethods = useForm<CasesFilterForm>({
    defaultValues: DEFAULT_FILTERS,
  });

  const { handleSubmit, reset } = filterMethods;

  const handleOpenFilterDrawer = () => setIsFilterDrawerOpen(true);
  const handleCloseFilterDrawer = () => setIsFilterDrawerOpen(false);

  const handleApplyFilters = handleSubmit((values) => {
    const rawRelated: any = (values as any).relatedTo;
    const rawAssigned: any = (values as any).assignedTo;
    const dateCreated: Date | null = (values as any).dateCreated ?? null;
    const followUp: Date | null = (values as any).followUp ?? null;
    const lastUpdate: Date | null = (values as any).lastUpdate ?? null;

    const buildCompanyLabel = (c: any) =>
      c?.name || c?.businessName || c?.companyName || c?.id || "";

    const buildUserLabel = (u: any) =>
      [u?.firstName, u?.lastName].filter(Boolean).join(" ") ||
      u?.email ||
      u?.id ||
      "";

    setAppliedFilters({
      status: values.status,
      type: values.type,
      dateFrom: values.dateFrom,
      dateTo: values.dateTo,
      dateCreated,
      followUp,
      lastUpdate,
      relatedTo: rawRelated
        ? { _id: rawRelated.id, label: buildCompanyLabel(rawRelated) }
        : null,
      assignedTo: rawAssigned
        ? { _id: rawAssigned.id, label: buildUserLabel(rawAssigned) }
        : null,
    });
    setPage(1);
    handleCloseFilterDrawer();
  });

  const handleResetFilters = () => {
    reset(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setPage(1);
  };
  const limit = 4;
  const offset = (page - 1) * limit;

  const params: any = {
    limit,
    offset,
  };

  if (searchText) {
    params.search = searchText;
  }
  if (appliedFilters.status) {
    params.status = appliedFilters.status._id ?? appliedFilters.status.label;
  }
  if (appliedFilters.type) {
    params.caseType = appliedFilters.type._id ?? appliedFilters.type.label;
  }
  if (appliedFilters.relatedTo && appliedFilters.relatedTo._id) {
    params.companyId = appliedFilters.relatedTo._id;
  }
  if (appliedFilters.assignedTo && appliedFilters.assignedTo._id) {
    params.assignedTo = appliedFilters.assignedTo._id;
  }

  if (appliedFilters.dateCreated) {
    const d = appliedFilters.dateCreated.toISOString().slice(0, 10);
    params.from = d;
    params.to = d;
  } else {
    if (appliedFilters.dateFrom) {
      params.from = appliedFilters.dateFrom.toISOString().slice(0, 10);
    }
    if (appliedFilters.dateTo) {
      params.to = appliedFilters.dateTo.toISOString().slice(0, 10);
    }
  }

  if (appliedFilters.followUp) {
    params.nextFollowupDate = appliedFilters.followUp
      .toISOString()
      .slice(0, 10);
  }
  if (appliedFilters.lastUpdate) {
    params.lastUpdate = appliedFilters.lastUpdate.toISOString().slice(0, 10);
  }

  const {
    data: casesResponse,
    isLoading: isCasesLoading,
    isError: isCasesError,
  } = useGetCasesQuery({ params });

  const apiRecords: any[] =
    (casesResponse as any)?.records ??
    (casesResponse as any)?.data?.records ??
    [];

  const meta: any =
    (casesResponse as any)?.meta ??
    (casesResponse as any)?.data?.meta ?? {
      page,
      pages: 1,
      total: apiRecords.length,
    };

  const tableRows: CaseRow[] = apiRecords.map((row: any): CaseRow => {
    const createdAt = row.createdAt ? new Date(row.createdAt) : null;
    const updatedAt = row.updatedAt ? new Date(row.updatedAt) : null;

    const formatDate = (d: Date | null) =>
      d
        ? d.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
        : "-";

    const formatDateTime = (d: Date | null) =>
      d
        ? d.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
        : "-";

    const assignedUserLabel =
      row.assignedUser?.name ??
      (row.assignedUser &&
        [row.assignedUser.firstName, row.assignedUser.lastName]
          .filter(Boolean)
          .join(" ")) ??
      "Unassigned";

    return {
      creationDate: formatDate(createdAt),
      status: row.status as CaseRow["status"],
      id: row.id,
      caseId: row.caseId ?? row.id,
      title: row.title,
      type: row.caseType,
      description: row.description ?? "",
      relatesTo: row.company?.name ?? "-",
      assignedTo: assignedUserLabel,
      assignedToEmail: row.assignedUser?.email,
      assignedToRole: row.assignedUser?.role?.name,
      followup: formatDate(
        row.nextFollowupDate ? new Date(row.nextFollowupDate) : null,
      ),
      lastUpdate: formatDate(updatedAt),
      updatedAt: formatDateTime(updatedAt),
    };
  });

  const statusCounts = data?.statusCounts;
  const monthlyGraph = data?.monthlyGraph ?? [];
  const cardsData = getCasesCardConfig(statusCounts);

  const currentPage = meta.page ?? page;
  const totalPages =
    meta.pages ?? Math.max(1, Math.ceil((meta.total ?? apiRecords.length) / limit));

  return {
    cardsData,
    monthlyGraph,
    isStatisticsLoading,
    isStatisticsError,
    refetchStatistics,
    searchText,
    setSearchText,
    isFilterDrawerOpen,
    handleOpenFilterDrawer,
    handleCloseFilterDrawer,
    isAddCaseModalOpen,
    setIsAddCaseModalOpen,
    filterMethods,
    handleApplyFilters,
    handleResetFilters,
    tableRows,
    isCasesLoading,
    isCasesError,
    currentPage,
    totalPages,
    handlePageChange: (newPage: number) => setPage(newPage),
    casesQueryParams: params,
  };
}
