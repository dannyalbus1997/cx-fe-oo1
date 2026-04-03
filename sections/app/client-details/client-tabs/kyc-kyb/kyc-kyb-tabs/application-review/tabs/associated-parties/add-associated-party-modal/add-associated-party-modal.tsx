"use client";

import React from "react";
import type { UseFormReturn } from "react-hook-form";
import {
  Box,
  Grid2,
  Button,
  Typography,
  InputAdornment,
} from "@mui/material";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
  SearchableSelectMultiple,
  RhfDatePicker,
} from "@root/components";
import {
  // titleOptions,
  designationOptions,
  // nationalityOptions,
  // countryOptions,
} from "./add-associated-party-modal.data";
import { SingleSelectCountriesDropdown } from "@root/components/global-dropdowns";
import type { AddAssociatedPartyFormData } from "./add-associated-party-modal.data";

interface AddAssociatedPartyModalProps {
  open: boolean;
  onClose: () => void;
  currentStep: number;
  methods: UseFormReturn<AddAssociatedPartyFormData>;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit: (data: AddAssociatedPartyFormData) => void;
  isSubmitting?: boolean;
}

const AddAssociatedPartyModal: React.FC<AddAssociatedPartyModalProps> = ({
  open,
  onClose,
  currentStep,
  methods,
  onNext,
  onPrevious,
  onSubmit,
  isSubmitting = false,
}) => {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Add Associated Party"
      hideAcceptBtn
      hideCancelBtn
      maxWidth="md"
    >
      <FormProvider
        methods={methods}
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {currentStep === 1 && (
            <Box sx={{ backgroundColor: "grayscale.100", p: 2 }}>
              <Typography
                variant="xlMedium"
                color="primary.light"
                sx={{ mb: 2 }}
              >
                Personal Information
              </Typography>
              <Grid2 container spacing={2}>
                {/* <Grid2 size={{ xxs: 12, md: 6, lg: 4 }}>
                  <SearchableSelect
                    name="title"
                    label="Title"
                    placeholder="Select Title"
                    options={titleOptions}
                    getOptionLabel={(option) => option?.label}
                    size="small"
                    sx={{ backgroundColor: "white" , borderRadius: "8px" }}
                  />
                </Grid2> */}
                <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                  <RHFTextField
                    required
                    name="firstName"
                    label="First Name"
                    placeholder="Enter First Name"
                    size="small"
                    sx={{ backgroundColor: "white" , borderRadius: "8px" }}
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                  <RHFTextField
                    required
                    name="lastName"
                    label="Last Name"
                    placeholder="Enter Last Name"
                    size="small"
                    sx={{ backgroundColor: "white" , borderRadius: "8px" }}
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                  <Box
                    sx={{
                      "& .MuiInputBase-root": {
                        backgroundColor: "white",
                        borderRadius: "8px",
                      },
                    }}
                  >
                    <RhfDatePicker
                      required
                      name="dateOfBirth"
                      label="Date of Birth"
                      fullWidth
                      size="small"
                      other={{
                        slotProps: {
                          textField: {
                            placeholder: "dd/mm/yyyy",
                          },
                        },
                      }}
                    />
                  </Box>
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                  <RHFTextField
                    required
                    name="email"
                    label="Email"
                    placeholder="Enter Email"
                    size="small"
                    sx={{ backgroundColor: "white", borderRadius: "8px" }}
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                  <RHFTextField
                    required
                    name="phoneNumber"
                    label="Phone Number"
                    placeholder="Enter Phone Number"
                    size="small"
                    inputProps={{ maxLength: 50 }}
                    sx={{ backgroundColor: "white", borderRadius: "8px" }}
                  />
                </Grid2>
                <Grid2 size={{ xxs: 12, md: 6, lg: 4 }}>
                  <SearchableSelectMultiple
                    name="designation"
                    label="Designation"
                    placeholder="Select Designation"
                    required
                    options={designationOptions}
                    getOptionLabel={(option) => option?.label}
                    size="small"
                    sx={{ backgroundColor: "white", borderRadius: "8px" }}
                  />
                </Grid2>
                <Grid2 size={{ xxs: 12, md: 6, lg: 4 }}>
                  <RHFTextField
                    name="shareSize"
                    label="Share Size (%)"
                    placeholder="0"
                    type="number"
                    size="small"
                    sx={{ backgroundColor: "white", borderRadius: "8px" }}
                    inputProps={{ min: 0, max: 100, step: "0.01" }}
                    EndIcon={
                      <InputAdornment position="end">%</InputAdornment>
                    }
                  />
                </Grid2>
                <Grid2 size={{ xxs: 12, md: 6, lg: 4 }}>
                  <SingleSelectCountriesDropdown
                    required
                    name="nationality"
                    label="Nationality"
                    placeholder="Enter Nationality"
                    size="small"
                    sx={{ backgroundColor: "white",  borderRadius: "8px" }}
                  />
                </Grid2>
              </Grid2>
            </Box>
          )}

          {currentStep === 2 && (
            <>
              <Box sx={{ backgroundColor: "grayscale.100", p: 2 }}>
                <Typography
                  variant="xlMedium"
                  color="primary.light"
                  sx={{ mb: 2 }}
                >
                  Address Information
                </Typography>
                <Grid2 container spacing={2}>
                  <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                    <RHFTextField
                      required
                      name="addressLine1"
                      label="Address Line 1"
                      placeholder="Enter Address Line 1"
                      size="small"
                      sx={{ backgroundColor: "white", borderRadius: "8px" }}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                    <RHFTextField
                      name="addressLine2"
                      label="Address Line 2"
                      placeholder="Enter Address Line 2"
                      size="small"
                      sx={{ backgroundColor: "white", borderRadius: "8px" }}
                    />
                  </Grid2>
                  <Grid2 size={{ xxs: 12, md: 6, lg: 4 }}>
                    <SingleSelectCountriesDropdown
                      name="country"
                      label="Country"
                      placeholder="Enter Country"
                      size="small"
                      sx={{ backgroundColor: "white", borderRadius: "8px" }}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, md: 6 }}>
                    <RHFTextField
                      name="city"
                      label="City"
                      placeholder="Enter City"
                      size="small"
                      sx={{ backgroundColor: "white", borderRadius: "8px" }}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, md: 6 }}>
                    <RHFTextField
                      name="postCode"
                      label="Post Code"
                      placeholder="Enter Post Code"
                      size="small"
                      sx={{ backgroundColor: "white", borderRadius: "8px" }}
                    />
                  </Grid2>
                </Grid2>
              </Box>

              <Box sx={{ backgroundColor: "grayscale.100", p: 2 }}>
                <Typography
                  variant="xlMedium"
                  color="primary.light"
                  sx={{ mb: 2 }}
                >
                  Occupation Information
                </Typography>
                <Grid2 container spacing={2}>
                  <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                    <RHFTextField
                      name="occupationCategory"
                      label="Occupation Category"
                      placeholder="Enter Occupation Category"
                      size="small"
                      sx={{ backgroundColor: "white", borderRadius: "8px" }}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                    <RHFTextField
                      name="occupationSubcategory"
                      label="Occupation Subcategory"
                      placeholder="Enter Occupation Subcategory"
                      size="small"
                      sx={{ backgroundColor: "white", borderRadius: "8px" }}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, md: 6, lg: 4 }}>
                    <RHFTextField
                      name="occupationTitle"
                      label="Occupation Title"
                      placeholder="Enter Occupation Title"
                      size="small"
                      sx={{ backgroundColor: "white", borderRadius: "8px" }}
                    />
                  </Grid2>
                </Grid2>
              </Box>
            </>
          )}

          <Box
            sx={{
              display: "flex",
              flexDirection: { xxs: "column-reverse", sm: "row" },
              justifyContent: "flex-end",
              alignItems: "stretch",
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
                    minWidth: { xxs: "100%", sm: "auto" },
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
                    minWidth: { xxs: "100%", sm: "auto" },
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
                    minWidth: { xxs: "100%", sm: "auto" },
                  }}
                  size="small"
                >
                  Previous
                </Button>
                <Button
                  variant="contained"
                  onClick={methods.handleSubmit(onSubmit)}
                  disabled={isSubmitting}
                  sx={{
                    textTransform: "none",
                    borderRadius: "8px",
                    minWidth: { xxs: "100%", sm: "auto" },
                  }}
                  size="small"
                >
                  {isSubmitting ? "Adding..." : "Add Associated Party"}
                </Button>
              </>
            )}
          </Box>
        </Box>
      </FormProvider>
    </CustomModal>
  );
};

export default AddAssociatedPartyModal;
