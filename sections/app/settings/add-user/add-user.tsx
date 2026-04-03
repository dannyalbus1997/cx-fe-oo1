"use client";
import { Box, Typography, Paper, Grid2, MenuItem, Select } from "@mui/material";
import {
  FormProvider,
  RHFTextField,
  SearchableSelect,
  SearchableSelectAsync,
} from "@root/components/rhf";
import CustomButton from "@root/components/buttons/custom-button/CustomButton";
import { countryCodeOptions, statusOptions } from "./add-user.data";
import { useAddUser } from "./use-add-user";
import { useLazyGetRolesQuery } from "@root/services/users-api";
import LoadingButton from "@mui/lab/LoadingButton";

interface AddRoleProps {
  mode?: "add" | "edit" | "view";
  roleId?: number;
}

export default function AddUser(props?: AddRoleProps) {
  const {
    methods,
    handleSubmit,
    onSubmit,
    handleCancel,
    countryCode,
    setValue,
    isLoading,
    isViewMode,
    isEditMode,
  } = useAddUser(props);

  const [originalFetchRoles, originalRolesData] = useLazyGetRolesQuery();
  
  const rolesQuery = [
    (args: any) => {
      const params = args?.params || args;
      const urlParams = new URLSearchParams();
      
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          urlParams.append(key, String(value));
        }
      });
      
      return originalFetchRoles({ queryString: urlParams.toString() });
    },
    originalRolesData,
  ] as any;

  return (
    <>
      <Paper
        variant="elevation"
        elevation={1}
        sx={{
          p: 4,
          mt: 2,
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <Grid2 container spacing={3} sx={{ pb: 12 }}>
              <Grid2 size={{ xs: 12, md: 4 }}>
                <Box>
                  <Typography
                    variant="textLgBold"
                    sx={{ mb: 1, fontWeight: 900 }}
                  >
                    {isViewMode
                      ? "View User"
                      : isEditMode
                        ? "Edit User"
                        : "Add User"}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", fontWeight: 400 }}
                  >
                    {isViewMode
                      ? "View user profile details."
                      : isEditMode
                        ? "Update team member's user profile information."
                        : "Onboard a new team member by creating their user profile."}
                  </Typography>
                </Box>
              </Grid2>

              {/* Right Side: Form Fields */}
              <Grid2 size={{ xs: 12, md: 8 }}>
                <Grid2 container spacing={2}>
                  <Grid2 size={6}>
                    <RHFTextField
                      name="firstName"
                      label="First Name"
                      placeholder="Enter your first name"
                      size="small"
                      disabled={isViewMode}
                    />
                  </Grid2>
                  <Grid2 size={6}>
                    <RHFTextField
                      name="lastName"
                      label="Last Name"
                      placeholder="Enter your last name"
                      size="small"
                      disabled={isViewMode}
                    />
                  </Grid2>
                  <Grid2 size={6}>
                    <RHFTextField
                      name="email"
                      label="Email"
                      placeholder="Enter your email"
                      type="email"
                      required
                      size="small"
                      disabled={isViewMode}
                    />
                  </Grid2>
                  <Grid2 size={6}>
                    <Box>
                      <Typography
                        variant="body2"
                        sx={{
                          mb: 0.5,
                          color: "text.primary",
                          fontWeight: 600,
                        }}
                      >
                        Phone number
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          gap: 1,
                          alignItems: "flex-start",
                        }}
                      >
                        <Select
                          value={countryCode}
                          onChange={(e) =>
                            setValue("countryCode", e.target.value)
                          }
                          size="small"
                          disabled={isViewMode}
                          sx={{
                            minWidth: 140,
                            "& .MuiSelect-select": {
                              display: "flex",
                              alignItems: "center",
                              gap: 0.5,
                              py: 1.25,
                            },
                          }}
                        >
                          {countryCodeOptions.map((option) => (
                            <MenuItem key={option.code} value={option.code}>
                              {option.flag} {option.code}
                            </MenuItem>
                          ))}
                        </Select>
                        <RHFTextField
                          name="phoneNumber"
                          placeholder="000-000-0000"
                          size="small"
                          disabled={isViewMode}
                          sx={{ flex: 1 }}
                        />
                      </Box>
                    </Box>
                  </Grid2>
                  <Grid2 size={6}>
                    <SearchableSelectAsync
                      name="role"
                      label="Role"
                      placeholder="Select"
                      apiQuery={rolesQuery}
                      externalParams={{
                        limit: 10,
                        offset: 0,
                        type: "CORPORATE_APP",
                        isActive: true,
                      }}
                      getOptionLabel={(option: any) =>
                        option?.name || option?.label || option?.title
                      }
                      isOptionEqualToValue={(option: any, value: any) =>
                        option?.id === value?.id || option?._id === value?._id
                      }
                      size="small"
                      disabled={isViewMode}
                    />
                  </Grid2>
                  <Grid2 size={6}>
                    <SearchableSelect
                      name="status"
                      label="Status"
                      placeholder="Select"
                      options={statusOptions}
                      size="small"
                      disabled={isViewMode}
                    />
                  </Grid2>
                </Grid2>
              </Grid2>
            </Grid2>
          </Box>
        </FormProvider>

        {/* Cancel and Save Buttons - Bottom Right Corner of Paper */}
        {!isViewMode && (
          <Box
            sx={{
              position: "absolute",
              bottom: 16,
              right: 16,
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
            }}
          >
            <CustomButton
              variant="outlined"
              onClick={handleCancel}
              sx={{
                borderColor: "grayscale.300",
                color: "grayscale.800",
                "&:hover": {
                  borderColor: "grayscale.400",
                  bgcolor: "grayscale.50",
                },
              }}
            >
              Cancel
            </CustomButton>

            <LoadingButton
              variant="contained"
              fullWidth
              loading={isLoading}
              loadingPosition="center"
              disabled={isLoading}
              size="small"
              onClick={handleSubmit(onSubmit)}
            >
              {isEditMode ? "Update" : "Save"}
            </LoadingButton>
          </Box>
        )}
        {isViewMode && (
          <Box
            sx={{
              position: "absolute",
              bottom: 16,
              right: 16,
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
            }}
          >
            <CustomButton
              variant="outlined"
              onClick={handleCancel}
              sx={{
                borderColor: "grayscale.300",
                color: "grayscale.800",
                "&:hover": {
                  borderColor: "grayscale.400",
                  bgcolor: "grayscale.50",
                },
              }}
            >
              Back
            </CustomButton>
          </Box>
        )}
      </Paper>
    </>
  );
}
