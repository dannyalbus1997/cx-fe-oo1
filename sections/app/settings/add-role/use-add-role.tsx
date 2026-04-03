"use client";
import { useState, useMemo, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useRouter, useSearchParams } from "next/navigation";
import type { PermissionItem } from "@root/components";
import { admin_app_permissions, corporate_app_permissions, portalOptions } from "./add-role.data";
import {
  rolesData
} from "@root/sections/app/settings/Tabs/admin-role/admin-data.data";
import { usePageHeader } from "@root/contexts/page-header-context";
import { useDispatch } from "@root/store";
import { setHideLayout } from "@root/store/settings-slice";
import { paths } from "@root/path";
import { useAddRoleMutation, useUpdateRoleMutation , useGetRoleByIdQuery} from "@root/services/role-api";
import toast from "react-hot-toast";
import { useSelector } from "@root/store";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";

// Helper function to flatten all permission values recursively
const flattenAllPermissions = (
  items: PermissionItem[],
  depth = 0,
  maxDepth = 5,
): string[] => {
  if (depth > maxDepth) return [];
  const result: string[] = [];
  items.forEach((item) => {
    result.push(item.value);
    if (item.children && item.children.length > 0) {
      result.push(...flattenAllPermissions(item.children, depth + 1, maxDepth));
    }
  });
  return result;
};

// Validation schema
const validationSchema = Yup.object().shape({
  portalName: Yup.object()
    .required("Portal Name is required")
    .nullable()
    .test(
      "portalName",
      "Portal Name is required",
      (value) => value !== null && value !== undefined,
    ),
  roleName: Yup.string()
    .required("Role Name is required")
    .trim()
    .min(2, "Role Name must be at least 2 characters")
    .max(100, "Role Name must not exceed 100 characters"),
  roleDescription: Yup.string()
    .required("Role Description is required")
    .trim()
    .min(10, "Role Description must be at least 10 characters")
    .max(500, "Role Description must not exceed 500 characters"),
});

interface UseAddRoleProps {
  mode?: "add" | "edit" | "view";
  roleId?: number;
}

export const useAddRole = (props?: UseAddRoleProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const { setTitle, setSubtitle } = usePageHeader();

  const { user } = useSelector((state: any) => state.auth);


  const [addRole, { isLoading: isAddingRole }] = useAddRoleMutation();
  const [updateRole, { isLoading: isUpdatingRole }] = useUpdateRoleMutation();

  const [allPermissions, setAllPermissions] = useState<PermissionItem[]>([]);

  useEffect(() => {
    if (user?.userType === "ADMIN_APP") {
      setAllPermissions(admin_app_permissions);
    } else {
      setAllPermissions(corporate_app_permissions);
    }
  }, [user?.userType]);
  
  // Determine mode from search params or props
  const mode =
    props?.mode ??
    (searchParams.has("add-role")
      ? "add"
      : searchParams.has("edit-role")
        ? "edit"
        : searchParams.has("view-role")
          ? "view"
          : "add");

  // Get roleId from search params or props
  const roleIdParam = searchParams.get("roleId");
 

  // Fetch role data only when roleId exists and we're in edit or view mode
  const shouldFetchRole = roleIdParam && (mode === "edit" || mode === "view");
  const { data: getRoleByIdData, isLoading: isGettingRoleByIdData} = useGetRoleByIdQuery(
    roleIdParam!,
    { skip: !shouldFetchRole }
  );

  

  const isViewMode = mode === "view";

  const [permissionValues, setPermissionValues] = useState<
    Record<string, boolean>
  >({});
  // Removed unused roleData state per lint warning

  // Set page header and layout visibility
  useEffect(() => {
    dispatch(setHideLayout(true));
    if (mode === "add") {
      setTitle("Add Role");
      setSubtitle("Create a new role with custom permissions.");
    } else if (mode === "edit") {
      setTitle("Edit Role");
      setSubtitle("Update role details and permissions.");
    } else if (mode === "view") {
      setTitle("View Role");
      setSubtitle("View role details and permissions.");
    }

    return () => {
      dispatch(setHideLayout(false));
    };
  }, [mode, dispatch, setTitle, setSubtitle]);

  // Get all permission values from the combined array
  const allPermissionValues = useMemo(
    () => flattenAllPermissions(allPermissions),
    [allPermissions],
  );

  // Check if all permissions are checked
  const isFullAccessChecked = useMemo(() => {
    if (allPermissionValues.length === 0) return false;
    return allPermissionValues.every(
      (value) => permissionValues[value] === true,
    );
  }, [allPermissionValues, permissionValues]);

  // Check if some (but not all) permissions are checked
  const isFullAccessIndeterminate = useMemo(() => {
    const checkedCount = allPermissionValues.filter(
      (value) => permissionValues[value] === true,
    ).length;
    return checkedCount > 0 && checkedCount < allPermissionValues.length;
  }, [allPermissionValues, permissionValues]);

  const handlePermissionChange = (values: Record<string, boolean>) => {
    // Merge new values with existing ones to preserve values from other accordions
    setPermissionValues((prev) => ({ ...prev, ...values }));
  };

  // Handle Full Access checkbox change
  const handleFullAccessChange = useCallback(
    (checked: boolean) => {
      const newValues = allPermissionValues.reduce(
        (acc, value) => {
          acc[value] = checked;
          return acc;
        },
        {} as Record<string, boolean>,
      );
      setPermissionValues(newValues);
    },
    [allPermissionValues],
  );

  // Find role data if roleId is provided
  const roleDataFromId = useMemo(() => {
    if (roleIdParam) {
      return rolesData.find((r) => r.id === roleIdParam) || null;
    }
    return null;
  }, [roleIdParam]);

  const methods = useForm({
    resolver: isViewMode ? undefined : yupResolver(validationSchema),
    defaultValues: {
      portalName: roleDataFromId
        ? { label: "Super Admin", value: "super-admin" }
        : null,
      roleName: roleDataFromId?.roleName || "",
      roleDescription: roleDataFromId?.roleDescription || "",
    },
    mode: "onChange",
  });

  // Update form when role data changes (from API)
  useEffect(() => {
    // Handle different possible response structures
    const roleData = getRoleByIdData?.data?.data || getRoleByIdData?.data || getRoleByIdData;
    
    if (roleData && (mode === "edit" || mode === "view")) {
      
      // Map portal name based on type field from API
      let portalNameOption = null;
      if (roleData.type) {
        // If type is ADMIN_APP, show "super Admin", otherwise show "Company Owner"
        const portalLabel = roleData.type === "ADMIN_APP" ? "super Admin" : "Company Owner";
        const portalMatch = portalOptions.find(
          (opt) => opt.label === portalLabel
        );
        portalNameOption = portalMatch 
          ? { label: portalMatch.label, value: portalMatch._id, _id: portalMatch._id }
          : null;
      }

      // Reset form with API data
      methods.reset({
        portalName: portalNameOption,
        roleName: roleData.name || "",
        roleDescription: roleData.description || "",
      });

      // Set permissions from API response
      if (roleData.permissionSlugs && Array.isArray(roleData.permissionSlugs)) {
        const permissionsMap: Record<string, boolean> = {};
        roleData.permissionSlugs.forEach((slug: string) => {
          permissionsMap[slug] = true;
        });
        setPermissionValues(permissionsMap);
      } else if (roleData.permissions && Array.isArray(roleData.permissions)) {
        // Handle alternative permission structure
        const permissionsMap: Record<string, boolean> = {};
        roleData.permissions.forEach((permission: any) => {
          const slug = typeof permission === 'string' ? permission : permission.slug || permission.value;
          if (slug) {
            permissionsMap[slug] = true;
          }
        });
        setPermissionValues(permissionsMap);
      }
    }
  }, [getRoleByIdData, mode, methods]);

  // Update form when role data changes (from local data - fallback)
  useEffect(() => {
    if (roleDataFromId && !getRoleByIdData?.data) {
      // setRoleData(roleDataFromId);
      methods.reset({
        portalName: { label: "Super Admin", value: "super-admin" },
        roleName: roleDataFromId.roleName,
        roleDescription: roleDataFromId.roleDescription,
      });
    }
  }, [roleDataFromId, getRoleByIdData, methods]);

  const { handleSubmit } = methods;

  
  const onSubmit = async () => {
    // Form submission handled by handleSubmit
  };

  const handleCancel = useCallback(() => {
    router.push(`${paths.settings.base}?activeTab=${SettingTabEnum.ROLES}`);
  }, [router]);

  const handleSaveClick = useCallback(async () => {
    handleSubmit(async (formData: any) => {      
      const basePayload = {
        name:  formData.roleName,
        slug: formData.roleName?.toLowerCase().replace(/\s+/g, '-') || '',
        type: formData.portalName?.label === "super Admin" ? "ADMIN_APP" : "CORPORATE_APP",
        description: formData.roleDescription,
        permissionSlugs: Object.keys(permissionValues || {}).filter(key => permissionValues[key]),
      };
      
      try {
        let response;
        if (mode === "edit" && roleIdParam) {
          const updatePayload: any = { ...basePayload, id: roleIdParam };
          response = await updateRole(updatePayload).unwrap();
          toast.success(response?.data?.message || "Role updated successfully");
        } else {
          response = await addRole(basePayload).unwrap();
          toast.success(response?.data?.message || "Role added successfully");
        }
        router.push(`${paths.settings.base}?activeTab=${SettingTabEnum.ROLES}`);
      } catch (error: any) {
        toast.error(error?.data?.message ?? "Something went wrong");
      }
    })();
  }, [handleSubmit, permissionValues, router, addRole, updateRole, mode, roleIdParam]);

  return {
    mode,
    roleIdParam,
    isViewMode,
    permissionValues,
    allPermissionValues,
    isFullAccessChecked,
    isFullAccessIndeterminate,
    handlePermissionChange,
    handleFullAccessChange,
    methods,
    handleSubmit,
    onSubmit,
    handleCancel,
    handleSaveClick,
    isAddingRole,
    isUpdatingRole,
    isLoading: isAddingRole || isUpdatingRole,
    isGettingRoleByIdData,
    getRoleByIdData,
    user
  };
};
