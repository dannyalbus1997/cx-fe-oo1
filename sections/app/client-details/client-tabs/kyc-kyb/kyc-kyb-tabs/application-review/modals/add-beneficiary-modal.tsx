"use client";

import React from "react";
import { Box, Grid, Button, Typography } from "@mui/material";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
  SearchableSelect,
  RhfDatePicker,
} from "@root/components";
import {
  titleOptions,
  nationalityOptions,
  countryOptions,
} from "../data/application-details.data";

interface AddBeneficiaryModalProps {
  open: boolean;
  onClose: () => void;
  currentStep: number;
  methods: any;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit: (data: any) => void;
}

const AddBeneficiaryModal: React.FC<AddBeneficiaryModalProps> = ({
  open,
  onClose,
  currentStep,
  methods,
  onNext,
  onPrevious,
  onSubmit,
}) => {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Add Associated Party"
      hideAcceptBtn={true}
      hideCancelBtn={true}
      maxWidth="md"
    >
      <FormProvider
        methods={methods}
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {currentStep === 1 && (
            <>
              {/* Personal Information Section */}
              <Box sx={{ backgroundColor: "grayscale.100", p: 2 }}>
                <Typography
                  variant="xlMedium"
                  color="primary.light"
                  sx={{ mb: 2 }}
                >
                  Personal Information
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6} lg={4}>
                    <SearchableSelect
                      name="title"
                      label="Title"
                      placeholder="Select Title"
                      options={titleOptions}
                      getOptionLabel={(option) => option?.label}
                      size="small"
                      sx={{ backgroundColor: "white" }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="firstName"
                      label="First Name"
                      placeholder="Enter First Name"
                      size="small"
                      sx={{ backgroundColor: "white" }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="lastName"
                      label="Last Name"
                      placeholder="Enter Last Name"
                      size="small"
                      sx={{ backgroundColor: "white" }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RhfDatePicker
                      name="dateOfBirth"
                      label="Date of Birth"
                      fullWidth
                      other={{
                        slotProps: {
                          textField: {
                            placeholder: "dd/mm/yyyy",
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="email"
                      label="Email"
                      placeholder="Enter Email"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="phoneNumber"
                      label="Phone Number"
                      placeholder="Enter Phone Number"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="designation"
                      label="Designation"
                      placeholder="Enter Designation"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="shareSize"
                      label="Share Size (%)"
                      placeholder="Enter Share Size"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <SearchableSelect
                      name="nationality"
                      label="Nationality"
                      placeholder="Enter Nationality"
                      options={nationalityOptions}
                      getOptionLabel={(option) => option?.label}
                      size="small"
                    />
                  </Grid>
                </Grid>
              </Box>

              {/* Business Information Section */}
              <Box sx={{ backgroundColor: "grayscale.100", p: 2 }}>
                <Typography
                  variant="xlMedium"
                  color="primary.light"
                  sx={{ mb: 2 }}
                >
                  Business Information
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <RHFTextField
                      name="companyName"
                      label="Company Name"
                      placeholder="Enter Company Name"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <RHFTextField
                      name="registrationNumber"
                      label="Registration Number"
                      placeholder="Enter Registration Number"
                      size="small"
                    />
                  </Grid>
                </Grid>
              </Box>
            </>
          )}

          {currentStep === 2 && (
            <>
              {/* Address Information Section */}
              <Box sx={{ backgroundColor: "grayscale.100", p: 2 }}>
                <Typography
                  variant="xlMedium"
                  color="primary.light"
                  sx={{ mb: 2 }}
                >
                  Address Information
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="addressLine1"
                      label="Address Line 1"
                      placeholder="Enter Address Line 1"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="addressLine2"
                      label="Address Line 2"
                      placeholder="Enter Address Line 2"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <SearchableSelect
                      name="country"
                      label="Country"
                      placeholder="Enter Country"
                      options={countryOptions}
                      getOptionLabel={(option) => option?.label}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <RHFTextField
                      name="city"
                      label="City"
                      placeholder="Enter City"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <RHFTextField
                      name="postCode"
                      label="Post Code"
                      placeholder="Enter Post Code"
                      size="small"
                    />
                  </Grid>
                </Grid>
              </Box>

              {/* Occupation Information Section */}
              <Box sx={{ backgroundColor: "grayscale.100", p: 2 }}>
                <Typography
                  variant="xlMedium"
                  color="primary.light"
                  sx={{ mb: 2 }}
                >
                  Occupation Information
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="occupationCategory"
                      label="Occupation Category"
                      placeholder="Enter Occupation Category"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="occupationSubcategory"
                      label="Occupation Subcategory"
                      placeholder="Enter Occupation Subcategory"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={6} lg={4}>
                    <RHFTextField
                      name="occupationTitle"
                      label="Occupation Title"
                      placeholder="Enter Occupation Title"
                      size="small"
                    />
                  </Grid>
                </Grid>
              </Box>
            </>
          )}

          {/* Modal Footer Buttons */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              mt: 2,
            }}
          >
            {currentStep === 1 ? (
              <>
                <Button
                  variant="outlined"
                  onClick={onClose}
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
                  onClick={onNext}
                  sx={{
                    textTransform: "none",
                    borderRadius: "8px",
                  }}
                  size="small"
                >
                  Next
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outlined"
                  onClick={onPrevious}
                  sx={{
                    textTransform: "none",
                    borderRadius: "8px",
                  }}
                  size="small"
                >
                  Previous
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
                  Add Beneficiary
                </Button>
              </>
            )}
          </Box>
        </Box>
      </FormProvider>
    </CustomModal>
  );
};

export default AddBeneficiaryModal;
