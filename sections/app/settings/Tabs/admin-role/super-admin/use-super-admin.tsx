import { paths } from "@root/path";
import { useGetRolesQuery, useUpdateRoleMutation } from "@root/services/role-api";
import { useFormLib } from "@root/utils/hooks/use-form-lib";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import toast from "react-hot-toast";
import type { RoleData } from "../admin-data.data";
import { AdminColumns } from "../admin-data.data";
import { defaultFilterValues } from "../filter.data";

export const useSuperAdmin = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedFilters, setAppliedFilters] = useState<any>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const limit = 10;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Calculate offset for pagination (following project pattern)
  const offset = (currentPage - 1) * limit;

  // Build query parameters from filters (mapping to API expected format)
  const queryParams: any = {
    type: "ADMIN_APP",
    offset,
    limit,
  };

  if (appliedFilters.roleName) {
    queryParams.roleName =
      typeof appliedFilters.roleName === "string"
        ? appliedFilters.roleName
        : appliedFilters.roleName?.value ||
          appliedFilters.roleName?.label ||
          appliedFilters.roleName;
  }
  if (appliedFilters.userStatus) {
    queryParams.isActive =
      typeof appliedFilters.userStatus === "string"
        ? appliedFilters.userStatus === "Active"
        : appliedFilters.userStatus?.value === "Active" ||
          appliedFilters.userStatus?.label === "Active";
  }
  if (appliedFilters.createdDate?.startDate) {
    queryParams.createdAt = new Date(
      appliedFilters.createdDate.startDate
    ).toISOString();
  }
  if (appliedFilters.createdDate?.endDate) {
    queryParams.updatedAt = new Date(
      appliedFilters.createdDate.endDate
    ).toISOString();
  }
  if (searchQuery) {
    queryParams.search = searchQuery;
  }

  const { data: fetchedRoles, isLoading: isGettingRoles } =
    useGetRolesQuery(queryParams);

  const [updateRole] = useUpdateRoleMutation();

  // Extract pagination from meta (following project pattern)
  const paginationMeta = fetchedRoles?.data?.meta;
  const totalPages = paginationMeta?.pages || 1;

  const [roles, setRoles] = useState<RoleData[]>([]);

  // Transform fetched roles data to match RoleData interface
  useEffect(() => {
    if (!fetchedRoles?.data?.records) return;

    const transformedRoles: RoleData[] = fetchedRoles.data.records.map(
      (role: any, index: number) => ({
        id: role.id || index + 1,
        roleName: role.name || "",
        roleDescription: role.description || "",
        isDefault:
          role.type === "ADMIN_APP" && role.slug === "super-admin",
        roleStatus: role.isActive ?? true,
        createdDate: role.createdAt
          ? dayjs(role.createdAt).format("MM-DD-YYYY h:mm A")
          : "",
        lastUpdatedDate: role.updatedAt
          ? dayjs(role.updatedAt).format("MM-DD-YYYY h:mm A")
          : "",
      })
    );
    setRoles(transformedRoles);
  }, [fetchedRoles]);

  // Reset to page 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Form for filters
  const filterMethods = useFormLib({
    defaultValues: defaultFilterValues,
  });

  const handleStatusToggle = async (id: number | string, checked: boolean) => {
    // Optimistic update
    setRoles((prevRoles) =>
      prevRoles.map((role) =>
        role.id === id ? { ...role, roleStatus: checked } : role
      )
    );

    try {
      await updateRole({
        id: id.toString(),
        isActive: checked,
      }).unwrap();
      toast.success("Role status updated successfully");
    } catch (error: any) {
      // Revert optimistic update on error
      setRoles((prevRoles) =>
        prevRoles.map((role) =>
          role.id === id ? { ...role, roleStatus: !checked } : role
        )
      );
      toast.error(error?.data?.message ?? "Failed to update role status");
    }
  };

  const handleAddRole = () => {
    router.push(paths.settings.RolesPermissions);
  };

  const handleView = (role: RoleData) => {
    router.push(
      `${paths.settings.RolesPermissions}?view-role&roleId=${role.id}`
    );
  };

  const handleEdit = (role: RoleData) => {
    router.push(
      `${paths.settings.RolesPermissions}?edit-role&roleId=${role.id}`
    );
  };

  const handleFilter = () => {
    setIsFilterDrawerOpen(true);
  };

  const handleCloseFilterDrawer = () => {
    setIsFilterDrawerOpen(false);
  };

  const handleResetFilters = () => {
    filterMethods.reset(defaultFilterValues);
    setAppliedFilters({});
    setCurrentPage(1);
  };

  const handleApplyFilters = () => {
    const filterValues = filterMethods.getValues();
    setAppliedFilters(filterValues);
    setIsFilterDrawerOpen(false);
    setCurrentPage(1);
  };

  // Roles are already filtered by API based on searchQuery
  const searchFilteredRoles = roles;

  // Define table columns
  const columns = AdminColumns({ handleStatusToggle, handleView, handleEdit });

  return {
    searchQuery,
    setSearchQuery,
    searchFilteredRoles,
    columns,
    handleFilter,
    isFilterDrawerOpen,
    handleCloseFilterDrawer,
    handleResetFilters,
    handleApplyFilters,
    filterMethods,
    handleAddRole,
    isGettingRoles,
    handlePageChange,
    currentPage,
    totalPages,
  };
};
