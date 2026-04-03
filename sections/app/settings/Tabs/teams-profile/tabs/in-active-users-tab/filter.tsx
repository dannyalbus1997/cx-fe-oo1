 
"use client";

import { CustomDrawer, FormProvider, SearchableSelect, RHFDateRangePicker, BoxLayout } from "@root/components";
import { userStatusOptions } from "./filter.data";
import { useLazyGetRolesQuery } from "@root/services/app/settings/roles/roles-api";
import { useMemo, useEffect } from "react";

interface FilterProps {
  isDrawerOpen: boolean;
  onClose: () => void;
  onReset: () => void;
  onApply: () => void;
  filterMethods: any;
}

const Filter = ({
  isDrawerOpen,
  onClose,
  onReset,
  onApply,
  filterMethods,
}: FilterProps) => {
  const [fetchRoles, { data: rolesData, isLoading: isLoadingRoles, isError: isErrorRoles }] =
    useLazyGetRolesQuery();

  const roleNameOptions = useMemo(() => {
    const records: any[] = Array.isArray(rolesData?.data?.records)
      ? rolesData.data.records
      : Array.isArray((rolesData as any)?.records)
      ? (rolesData as any).records
      : Array.isArray((rolesData as any)?.data)
      ? (rolesData as any).data
      : Array.isArray(rolesData)
      ? rolesData
      : [];

    return records
      .filter((role) => role && (role.id || role._id || role.value))
      .map((role) => {
        const roleId = role.id || role._id || role.value || "";
        const roleName = role.name || role.label || role.slug || role.description || roleId || "";
        return { label: roleName, value: roleId };
      })
      .filter((option) => option.value && option.label);
  }, [rolesData]);

  const buildRoleParams = () => ({
    limit: 100,
    offset: 0,
    type: "ADMIN_APP",
  });

  const handleRoleDropdownOpen = () => {
    const params = buildRoleParams();
    fetchRoles({ params });
  };
  
  useEffect(() => {
    if (isDrawerOpen) {
      const params = buildRoleParams();
      fetchRoles({ params });
    }
  }, [isDrawerOpen, fetchRoles]);

  return (
    <CustomDrawer
      title="Filters"
      isDrawerOpen={isDrawerOpen}
      onClose={onClose}
      okText="Apply"
      cancelText="Cancel"
      submitHandler={onApply}
      isCancel={true}
      footer={true}
      isOk={true}
      showResetIcon={true}
      onFooterActionSubmit={onReset}
      footerActionText="Reset"
    >
      <FormProvider methods={filterMethods.methods}>
        <BoxLayout customStyles={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <SearchableSelect
            name="roleName"
            label="Role Name"
            placeholder={isLoadingRoles ? "Loading..." : "Select"}
            options={roleNameOptions}
            getOptionLabel={(option) => (typeof option === "string" ? option : option?.label || "")}
            isOptionEqualToValue={(option, value) => {
              if (!option || !value) return false;
              return option?.value === value?.value;
            }}
            groupBy={() => ""}
            disabled={isLoadingRoles}
            onOpen={handleRoleDropdownOpen}
            noOptionsText={isLoadingRoles ? "Loading roles..." : isErrorRoles ? "Error loading roles" : "Nothing in the List"}
          />

          <SearchableSelect
            name="userStatus"
            label="User Status"
            placeholder="Select"
            options={userStatusOptions}
            getOptionLabel={(option) => option.label}
          />

          <RHFDateRangePicker
            name="createdDate"
            label="Created Date"
            size="small"
            fullWidth
            placeholder="mm/dd/yyyy"
          />

          <RHFDateRangePicker
            name="lastUpdatedDate"
            label="Last Updated Date"
            size="small"
            fullWidth
            placeholder="mm/dd/yyyy"
          />
        </BoxLayout>
      </FormProvider>
    </CustomDrawer>
  );
};

export default Filter;
