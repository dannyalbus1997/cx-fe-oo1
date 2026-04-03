"use client";

import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useFormLib } from "@root/utils/hooks/use-form-lib";
import { defaultFilterValues } from "./filter.data";
import { useGetUsersQuery, useUpdateUserStatusMutation } from "@root/services/app/settings/users/users-api";
import type { GetUsersParams, UserResponse } from "../users-interface";

const getRoleIdFromFilter = (roleFilter: any): string | undefined => {
  const raw =
    typeof roleFilter === "string"
      ? roleFilter
      : roleFilter?.value ?? roleFilter?.label ?? "";

  const trimmed = raw?.trim?.() ?? "";
  return trimmed || undefined;
};

const getValidDate = (value: any): Date | undefined => {
  const date = value ? new Date(value) : undefined;
  if (!date || Number.isNaN(date.getTime())) return undefined;
  return date;
};

const useInActiveUsersTab = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [appliedFilters, setAppliedFilters] = useState(defaultFilterValues);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const limit = 10;
  const offset = useMemo(() => (currentPage - 1) * limit, [currentPage, limit]);


  const queryParams: GetUsersParams = useMemo(() => {
    const baseParams: GetUsersParams = {
      limit,
      offset,
      applicationType: "ADMIN_APP",
      isActive: false,
    };

    const search = searchValue.trim();

    const roleId = getRoleIdFromFilter(appliedFilters.roleName);

    const createdFrom = getValidDate(appliedFilters.createdDate?.startDate)
      ?.toISOString()
      .split("T")[0];
    const createdTo = getValidDate(appliedFilters.createdDate?.endDate)
      ?.toISOString()
      .split("T")[0];

    return {
      ...baseParams,
      ...(search && { search }),
      ...(roleId && { roleIds: [roleId] }),
      ...(createdFrom && { createdFrom }),
      ...(createdTo && { createdTo }),
    };
  }, [offset, limit, searchValue, appliedFilters]);

  const {
    data: usersData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
  } = useGetUsersQuery({ params: queryParams }, {
    refetchOnMountOrArgChange: true,
  });


  const [updateUserStatus, { isLoading: isUpdatingStatus }] = useUpdateUserStatusMutation();
  const totalPages = useMemo(() => {
    if (!usersData?.data?.records) return 1;
    const inactiveCount = usersData.data.records.filter((user: UserResponse) => user.isActive === false).length;
    return Math.ceil(inactiveCount / limit) || 1;
  }, [usersData?.data?.records, limit]);

  const filteredUsersData = useMemo(() => {
    if (!usersData?.data?.records) return [];
    if (!Array.isArray(usersData.data.records)) return [];

    const normalizedSearch = searchValue.trim().toLowerCase();

    const roleId = getRoleIdFromFilter(appliedFilters.roleName);
    const startDate = getValidDate(appliedFilters.createdDate?.startDate);
    const endDate = getValidDate(appliedFilters.createdDate?.endDate);

    const inactiveUsers = usersData.data.records.filter((user: UserResponse) => {
      if (user.isActive) return false;

      if (normalizedSearch) {
        const fullName = `${user.firstName || ""} ${user.lastName || ""}`
          .trim()
          .toLowerCase();
        const email = (user.email || "").toLowerCase();
        if (!fullName.includes(normalizedSearch) && !email.includes(normalizedSearch)) {
          return false;
        }
      }

      if (roleId) {
        const userRoleId = (user as any).roleId || user.role?.id;
        if (!userRoleId || userRoleId !== roleId) {
          return false;
        }
      }

      if (startDate || endDate) {
        const createdAt = user.createdAt ? new Date(user.createdAt) : null;
        if (!createdAt || Number.isNaN(createdAt.getTime())) {
          return false;
        }

        if (startDate && createdAt < startDate) {
          return false;
        }
        if (endDate && createdAt > endDate) {
          return false;
        }
      }

      return true;
    });
    return inactiveUsers.map((user: UserResponse) => ({
      id: user.id,
      userId: user.id,
      userName: `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email,
      email: user.email,
      userStatus: "inactive",
      isActive: user.isActive,
      ComplianceStatus: user.sumsubVerificationStatus || "Not Started",
      role: user.role?.name || "N/A",
      timeStamp: user.createdAt ? new Date(user.createdAt).toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }) : "N/A",
    }));
  }, [usersData?.data?.records, searchValue, appliedFilters.roleName, appliedFilters.createdDate?.startDate, appliedFilters.createdDate?.endDate]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSortByChange = () => {
 
  };

  const handleRowClick = () => {
  };

  const methods = useForm({
    defaultValues: {
      userState: false,
    },
  });
  const { handleSubmit } = methods;
  const onStatusChangeSubmit = async (userId: string, isActive: boolean) => {
    try {
      await updateUserStatus({
        id: userId,
        isActive: isActive,
      }).unwrap();
    } catch {
    }
  };
  const filterMethods = useFormLib({
    defaultValues: defaultFilterValues,
  });

  const handleFilter = () => {
    setIsFilterDrawerOpen(true);
  };

  const handleCloseFilterDrawer = () => {
    setIsFilterDrawerOpen(false);
  };

  const handleResetFilters = () => {
    filterMethods.reset(defaultFilterValues);
    setAppliedFilters(defaultFilterValues);
    setCurrentPage(1);
  };

  const handleApplyFilters = () => {
    const filterValues = filterMethods.getValues();
    setAppliedFilters(filterValues);
    setCurrentPage(1);
    setIsFilterDrawerOpen(false);
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  return {
    currentPage,
    totalPages,
    handlePageChange,
    handleSortByChange,
    handleRowClick,
    methods,
    handleSubmit,
    onStatusChangeSubmit,
    isFilterDrawerOpen,
    handleFilter,
    handleCloseFilterDrawer,
    handleResetFilters,
    handleApplyFilters,
    filterMethods,
    usersData: filteredUsersData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    isUpdatingStatus,
    searchValue,
    handleSearchChange,
  };
};

export default useInActiveUsersTab;
