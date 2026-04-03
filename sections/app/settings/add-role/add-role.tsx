"use client";
import React from "react";
import {
  Box,
  Grid2 as Grid,
  Typography,
  CircularProgress,
} from "@mui/material";
import {
  FormProvider,
  RHFTextField,
  RolesPermissionAccordion,
  SearchableSelect,
  SingleCheckboxField,
  ActionsLoadingButtons,
} from "@root/components";
import {
  portalOptions,
  admin_app_permissions,
  corporate_app_permissions,
} from "./add-role.data";
import { useAddRole } from "./use-add-role";

interface AddRoleProps {
  mode?: "add" | "edit" | "view";
  roleId?: number;
}

export default function AddRole(props?: AddRoleProps) {
  const {
    mode,
    isViewMode,
    permissionValues,
    isFullAccessChecked,
    isFullAccessIndeterminate,
    handlePermissionChange,
    handleFullAccessChange,
    methods,
    handleSubmit,
    onSubmit,
    handleCancel,
    handleSaveClick,
    isLoading,
    isGettingRoleByIdData,
    user,
  } = useAddRole(props);

  // Show loading state while fetching role data
  if (isGettingRoleByIdData && (mode === "edit" || mode === "view")) {
    return (
      <Box
        sx={{
          p: 1,
          bgcolor: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "400px",
        }}
        borderRadius={2}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 1, bgcolor: "white" }} borderRadius={2}>
      <Grid container spacing={0} sx={{ width: "100%" }} columns={12}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="textSmBold" sx={{ color: "primary.light" }}>
            {mode === "add"
              ? "Add Role"
              : mode === "edit"
                ? "Edit Role"
                : "View Role"}
          </Typography>
          <br />
          <Typography variant="textXs" sx={{ color: "grayscale.500" }}>
            {mode === "add"
              ? "Set up new roles to manage permissions across your organisation."
              : mode === "edit"
                ? "Update role details and permissions for your organisation."
                : "View role details and permissions."}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <SearchableSelect
                  name="portalName"
                  label="Portal Name"
                  options={portalOptions}
                  required
                  placeholder="Select"
                  size="small"
                  getOptionLabel={(option) => option.label}
                  disabled={isViewMode}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <RHFTextField
                  name="roleName"
                  label="Role Name"
                  required
                  placeholder="Enter role name"
                  disabled={isViewMode}
                  size="small"
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <RHFTextField
                  name="roleDescription"
                  label="Role Description"
                  required
                  placeholder="Enter description"
                  multiline
                  rows={4}
                  disabled={isViewMode}
                />
              </Grid>
            </Grid>
          </FormProvider>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }} mt={2}>
          <Typography variant="textSmBold" sx={{ color: "primary.light" }}>
            Select Permissions
          </Typography>
          <br />
          <Typography variant="textXs" sx={{ color: "grayscale.500" }}>
            At least one permission should be assigned.
          </Typography>
        </Grid>
        <Grid
          size={{ xs: 12, md: 8 }}
          mt={2}
          sx={{
            borderTop: (theme) =>
              `1px solid ${theme.palette.grayscale?.[200] ?? "#E0E0E0"}`,
          }}
          pt={1}
        >
          {/* Full Access Checkbox */}
          <Box
            sx={{
              mb: 1,
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <SingleCheckboxField
                name="fullAccess"
                value={isFullAccessChecked}
                indeterminate={isFullAccessIndeterminate}
                onChangeHandler={
                  isViewMode ? undefined : handleFullAccessChange
                }
                sx={{ margin: 0 }}
                size="small"
                color="tertiary.800"
                disabled={isViewMode}
              />
              <Typography
                variant="textMd"
                sx={{ color: "primary.main", fontWeight: 600 }}
              >
                Full Access
              </Typography>
            </Box>
          </Box>

          <Grid container spacing={1} sx={{ width: "100%" }} columns={12}>
            {(() => {
              const permissions = user?.userType === "ADMIN_APP"
                ? admin_app_permissions
                : corporate_app_permissions;
              return permissions.map((permission: any) => (
              <Grid
                size={{ xs: 12, md: 6 }}
                key={permission.value}
                sx={{ mb: 0.5 }}
              >
                <RolesPermissionAccordion
                  title={permission.label}
                  sxParentAccordion={{
                    backgroundColor: "gray.50",
                    borderRadius: "10px",
                  }}
                  permissions={permission.children || []}
                  values={permissionValues}
                  onValuesChange={
                    isViewMode ? undefined : handlePermissionChange
                  }
                  checkboxItemsSpacing={2}
                  maxDepth={5}
                  disabled={isViewMode}
                  titleVariant="textXsMedium"
                />
              </Grid>
              ));
            })()}
          </Grid>
        </Grid>
      </Grid>

      {!isViewMode && (
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          <ActionsLoadingButtons
            handleCancelButton={handleCancel}
            handleSubmitButton={handleSaveClick}
            cancelButtonText="Cancel"
            submitButtonText="Save"
            showSubmitLoader={isLoading}
            justifyContent="flex-end"
          />
        </Box>
      )}
      {isViewMode && (
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          <ActionsLoadingButtons
            handleCancelButton={handleCancel}
            cancelButtonText="Back"
            showSubmitButton={false}
            justifyContent="flex-end"
          />
        </Box>
      )}
    </Box>
  );
}
