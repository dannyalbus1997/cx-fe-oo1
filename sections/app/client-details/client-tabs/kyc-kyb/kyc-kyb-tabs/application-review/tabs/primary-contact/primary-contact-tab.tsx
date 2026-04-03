"use client";

import React from "react";
import { Box, Grid, Button, CircularProgress, Typography } from "@mui/material";
import {
  FormProvider,
  RHFTextField,
  SearchableSelect,
  RhfDatePicker,
  EditNewWhiteIcon,
} from "@root/components";
import {
  genderOptions,
  nationalityOptions,
  countryOptions,
} from "../../data/application-details.data";

interface PrimaryContactTabProps {
  methods: any;
  isEditMode: boolean;
  isSubmitLoading?: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSubmit: (data: any) => void;
}

const PrimaryContactTab: React.FC<PrimaryContactTabProps> = ({
  methods,
  isEditMode,
  isSubmitLoading = false,
  onEdit,
  onCancel,
  onSubmit,
}) => {
  return (
    <Box>
      <FormProvider
        methods={methods}
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        {/* Personal Details Section */}
        <Box sx={{ mb: 3 }}>
          <Grid container>
            <Grid item xs={12} md={5}>
              <Typography
                variant="xlMedium"
                color="primary.light"
                sx={{ mb: 0.5 }}
              >
                Personal Details
              </Typography>
              <br />
              <Typography
                variant="textMd"
                color="grayscale.500"
                sx={{ mb: 2 }}
              >
                Review key personal details.
              </Typography>
            </Grid>
            <Grid item xs={12} md={7}>
              <Grid
                container
                spacing={2}
                borderBottom={"1px solid"}
                borderColor="grayscale.200"
                pb={2}
              >
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="title"
                    label="Title"
                    placeholder="Title"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="firstName"
                    label="First Name"
                    placeholder="First name"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="middleName"
                    label="Middle Name"
                    placeholder="Middle name"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="lastName"
                    label="Last Name"
                    placeholder="Last name"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="email"
                    label="Email"
                    placeholder="Email"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="phoneNumber"
                    label="Phone Number"
                    placeholder="Phone number"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RhfDatePicker
                    name="dateOfBirth"
                    label="Date of Birth"
                    fullWidth
                    disabled={!isEditMode || isSubmitLoading}
                    other={{
                      slotProps: {
                        textField: {
                          placeholder: "dd/mm/yyyy",
                        },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <SearchableSelect
                    name="gender"
                    label="Gender"
                    placeholder="Select"
                    options={genderOptions}
                    getOptionLabel={(option) => option?.label}
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12}>
                  <SearchableSelect
                    name="nationality"
                    label="Nationality"
                    placeholder="Select"
                    options={nationalityOptions}
                    getOptionLabel={(option) => option?.label}
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>

        {/* Address Information Section */}
        <Box sx={{ mb: 3 }}>
          <Grid container>
            <Grid item xs={12} md={5}>
              <Typography
                variant="xlMedium"
                color="primary.light"
                sx={{ mb: 0.5 }}
              >
                Address Information
              </Typography>
              <br />
              <Typography
                variant="textMd"
                color="grayscale.500"
                sx={{ mb: 2 }}
              >
                Manage the applicant Address Information
              </Typography>
            </Grid>
            <Grid item xs={12} md={7}>
              <Grid
                container
                spacing={2}
                borderBottom={"1px solid"}
                borderColor="grayscale.200"
                pb={2}
              >
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="addressOne"
                    label="Address One"
                    placeholder="Address"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="addressTwo"
                    label="Address Two"
                    placeholder="Address"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="city"
                    label="City"
                    placeholder="City"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="state"
                    label="State"
                    placeholder="State"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField
                    name="zipPostCode"
                    label="Zip/Post Code"
                    placeholder="Zip code"
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <SearchableSelect
                    name="residenceCountry"
                    label="Residence Country"
                    placeholder="Select"
                    options={countryOptions}
                    getOptionLabel={(option) => option?.label}
                    size="small"
                    disabled={!isEditMode || isSubmitLoading}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>



        {/* Edit, Cancel and Save Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            mt: 1,
          }}
        >
          {!isEditMode ? (
            <Button
              variant="contained"
              startIcon={
                <EditNewWhiteIcon
                  width="16px"
                  height="16px"
                  iconColor="white"
                />
              }
              onClick={onEdit}
              sx={{
                textTransform: "none",
                borderRadius: "8px",
                fontWeight: "400",
                fontSize: "14px",
              }}
              size="small"
            >
              Edit Details
            </Button>
          ) : (
            <>
              <Button
                variant="outlined"
                onClick={onCancel}
                sx={{
                  textTransform: "none",
                  borderRadius: "8px",
                }}
                size="small"
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                disabled={isSubmitLoading}
                onClick={methods.handleSubmit(onSubmit)}
                startIcon={isSubmitLoading ? <CircularProgress size={18} color="inherit" /> : null}
                sx={{
                  textTransform: "none",
                  borderRadius: "8px",
                }}
                size="small"
              >
                {isSubmitLoading ? "Saving..." : "Save"}
              </Button>
            </>
          )}
        </Box>
      </FormProvider>
    </Box>
  );
};

export default PrimaryContactTab;
