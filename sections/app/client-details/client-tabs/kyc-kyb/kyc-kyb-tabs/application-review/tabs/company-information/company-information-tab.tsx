"use client";

import React from "react";
import { Box, Button, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import {
  FormProvider,
  RHFTextField,
  RhfDatePicker,
  EditNewWhiteIcon,
} from "@root/components";
import { SingleSelectCountriesDropdown } from "@root/components/global-dropdowns";

interface CompanyInformationTabProps {
    methods: any;
  isEditMode: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSubmit: (data: any) => void;
}

const   CompanyInformationTab: React.FC<CompanyInformationTabProps> = ({
  methods,
  isEditMode,
  onEdit,
  onCancel,
  onSubmit,
}) => {
  return (
    <Box>
      <FormProvider methods={methods} onSubmit={methods.handleSubmit(onSubmit)}>
        {/* Company Information Section */}
        <Box sx={{ mb: 4 }}>
          <Grid container>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography
                variant="xlMedium"
                color="primary.light"
                sx={{ mb: 0.5 }}
              >
                Company Information
              </Typography>
              <br />
              <Typography variant="textMd" color="grayscale.500" sx={{ mb: 2 }}>
                Manage the Company Information
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <SingleSelectCountriesDropdown
                    name="incorporatedCountry"
                    label="Incorporated Country"
                    placeholder="Incorporated Country"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="companyName"
                    label="Company Name"
                    placeholder="Company Name"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="registrationNumber"
                    label="Registration number"
                    placeholder="Registration number"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RhfDatePicker
                    name="registrationDate"
                    label="Registration Date"
                    fullWidth
                    disabled={!isEditMode}
                    other={{
                      slotProps: {
                        textField: {
                          placeholder: "dd/mm/yyyy",
                        },
                      },
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RhfDatePicker
                    name="expiryDate"
                    label="Expiry Date"
                    fullWidth
                    disabled={!isEditMode}
                    other={{
                      slotProps: {
                        textField: {
                          placeholder: "dd/mm/yyyy",
                        },
                      },
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="phone"
                    label="Company Phone Number"
                    placeholder="Phone Number"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="email"
                    label="Company Email"
                    placeholder="Company Email"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="website"
                    label="Company Website"
                    placeholder="Company Website"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>

        {/* Address Information Section */}
        <Box sx={{ mb: 4 }}>
          <Grid container>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography
                variant="xlMedium"
                color="primary.light"
                sx={{ mb: 0.5 }}
              >
                Address Information
              </Typography>
              <br />
              <Typography variant="textMd" color="grayscale.500" sx={{ mb: 2 }}>
                Manage the Company Address Information
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="fullLegalAddress"
                    label="Full Legal Address"
                    placeholder="Full Legal Address"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="registeredAddress"
                    label="Registered Address"
                    placeholder="Registered Address"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="registeredCity"
                    label="Registered City"
                    placeholder="Registered City"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="registeredState"
                    label="Registered State"
                    placeholder="Registered State"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="registeredZipPostCode"
                    label="Registered Zip/Post Code"
                    placeholder="Registered Zip/Post Code"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <SingleSelectCountriesDropdown
                    name="registeredCountry"
                    label="Registered Country"
                    placeholder="Registered Country"
                    size="small"
                    disabled={!isEditMode}
                    isOptionEqualToValue={(option: any, value: any) =>
                      option?.alpha2 === value?.alpha2 ||
                      option?.isoCode === value?.isoCode ||
                      option?.id === value?.id ||
                      option?.label === value?.label
                    }
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>

        {/* Additional Company Details Section */}
        <Box sx={{ mb: 4 }}>
          <Grid container>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography
                variant="xlMedium"
                color="primary.light"
                sx={{ mb: 0.5 }}
              >
                Additional Company Details
              </Typography>
              <br />
              <Typography variant="textMd" color="grayscale.500" sx={{ mb: 2 }}>
                Manage the Additional Company Details
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="industrySectors"
                    label="Industry Sectors"
                    placeholder="Industry Sectors"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="businessDescriptions"
                    label="Business Descriptions"
                    placeholder="Business Descriptions"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={12}>
                  <RHFTextField
                    name="purposeOfAccount"
                    label="Purpose of Account"
                    placeholder="Purpose of Account"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>

        {/* Tax Information Section */}
        <Box sx={{ mb: 2 }}>
          <Grid container>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography
                variant="xlMedium"
                color="primary.light"
                sx={{ mb: 0.5 }}
              >
                Tax Information
              </Typography>
              <br />
              <Typography variant="textMd" color="grayscale.500" sx={{ mb: 2 }}>
                Manage the Company Tax Information
              </Typography>
            </Grid>
            <Grid
              size={{ xs: 12, md: 7 }}
              sx={{
                borderBottom: "1px solid",
                borderColor: "grayscale.200",
                pb: 2,
              }}
            >
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <SingleSelectCountriesDropdown
                    name="taxCountry"
                    label="Tax Country"
                    placeholder="Select"
                    size="small"
                    disabled={!isEditMode}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <RHFTextField
                    name="taxNumber"
                    label="Tax Number"
                    placeholder="Tax number"
                    size="small"
                    disabled={!isEditMode}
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
                onClick={methods.handleSubmit(onSubmit)}
                sx={{
                  textTransform: "none",
                  borderRadius: "8px",
                }}
                size="small"
              >
                Save
              </Button>
            </>
          )}
        </Box>
      </FormProvider>
    </Box>
  );
};

export default CompanyInformationTab;
