"use client";

import { useTheme, Box, Typography } from "@mui/material";
import { useState } from "react";
import { CustomDrawer, RefreshIcon, FilterButton } from "@root/components";
import {
  MultipleSearchableSelectField,
  DateRangePickerField,
} from "@root/components/fields";

export default function OnboardingFilter() {
  const theme = useTheme();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Mock data for dropdowns
  const applicationStatusOptions = [
    { _id: "1", label: "Lead" },
    { _id: "2", label: "With Compliance" },
    { _id: "3", label: "With Partner Bank" },
    { _id: "4", label: "Application Approved" },
    { _id: "5", label: "Application Rejected" },
  ];

  const complianceStatusOptions = [
    { _id: "1", label: "Not Started" },
    { _id: "2", label: "Screening" },
    { _id: "3", label: "Approved" },
    { _id: "4", label: "Awaiting Customer Response" },
  ];

  const partnerBankOptions = [
    { _id: "1", label: "Syncom" },
    { _id: "2", label: "Wise" },
  ];

  const countryOptions = [
    { _id: "1", label: "UK" },
    { _id: "2", label: "Canada" },
    { _id: "3", label: "UAE" },
    { _id: "4", label: "USA" },
    { _id: "5", label: "Nigeria" },
  ];

  const compliancePersonOptions = [
    { _id: "1", label: "Jenny Wilson" },
    { _id: "2", label: "John" },
    { _id: "3", label: "Joe" },
  ];

  const handleFilterClick = () => {
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleResetFilter = () => {};

  const labelStyle = {
    fontSize: "14px",
    fontWeight: 500,
    color: "#212121",

    display: "block",
  };

  const fieldContainerStyle = {
    mb: 1,
  };

  const dateFieldSX = {
    width: "100%",

    "& .MuiOutlinedInput-root": {
      height: "38px",
      fontSize: "14px",
      backgroundColor: "#fff",

      "& fieldset": {
        borderColor: "#e0e0e0",
      },

      "&:hover fieldset": {
        borderColor: "#bdbdbd",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#e0e0e0",
      },
    },

    "& .MuiOutlinedInput-input": {
      padding: "8px 12px", // ✅ fixes extra top padding
      fontSize: "14px",
    },

    "& .MuiInputAdornment-root svg": {
      fontSize: "18px",
      color: "#757575",
    },
  };

  return (
    <>
      <Box
        sx={{
          display: "inline-block",
          "& button.MuiButton-root": {
            backgroundColor: "#ffffff !important",
            border: "1px solid #e0e0e0 !important",
            borderColor: "#e0e0e0 !important",
            borderRadius: "6px !important",
            boxShadow: "none !important",
            padding: "6px 10px !important",
            height: "38px !important",
            textTransform: "none !important",
            fontSize: "14px !important",
            fontWeight: 400,
            minWidth: "auto !important",
            color: `${(theme as any).palette?.grayscale?.[900]} !important`,
            "&:hover": {
              backgroundColor: "#ffffff !important",
              borderColor: "#bdbdbd !important",
              boxShadow: "none !important",
            },
            "& .MuiSvgIcon-root": {
              color: `${(theme as any).palette?.grayscale?.[900]} !important`,
              fontSize: "20px !important",
            },
          },
        }}
      >
        <FilterButton onClick={handleFilterClick}>Filter</FilterButton>
      </Box>
      <CustomDrawer
        isDrawerOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        title="Filters"
        footer={true}
        isFooterSection={true}
        isCancel={true}
        isOk={true}
        okText="Apply Filters"
        cancelText="Cancel"
        submitHandler={handleCloseDrawer}
        cancelBtnHandler={handleCloseDrawer}
        showResetIcon={true}
        onFooterActionSubmit={handleResetFilter}
        footerResetIcon={
          <RefreshIcon iconColor="#000000" width="20px" height="20px" />
        }
      >
        <Box
          sx={{
            // Global styles to set dropdown height to match date range fields (38px)
            "& .MuiAutocomplete-root .MuiOutlinedInput-root": {
              height: "38px !important",
              minHeight: "38px !important",
              maxHeight: "38px !important",
              display: "flex !important",
              alignItems: "center !important",
            },
            "& .MuiAutocomplete-root .MuiOutlinedInput-input": {
              padding: "8px 12px !important",
              fontSize: "14px !important",
              lineHeight: "1.5 !important",
              height: "100% !important",
              display: "flex !important",
              alignItems: "center !important",
            },
            "& .MuiAutocomplete-root .MuiInputBase-input": {
              padding: "0 !important",
              height: "100% !important",
              display: "flex !important",
              alignItems: "center !important",
            },
            "& .MuiAutocomplete-root .MuiInputBase-input::placeholder": {
              opacity: "1 !important",
              color: "#757575 !important",
              fontSize: "14px !important",
              lineHeight: "1.5 !important",
            },
            // Global styles to ensure dropdown icons are visible and aligned
            "& .MuiAutocomplete-root .MuiAutocomplete-endAdornment": {
              display: "flex !important",
              alignItems: "center !important",
              justifyContent: "center !important",
              visibility: "visible !important",
              opacity: "1 !important",
              right: "12px !important",
              height: "100% !important",
            },
            "& .MuiAutocomplete-root .MuiAutocomplete-endAdornment .MuiSvgIcon-root":
              {
                color: "#757575 !important",
                fontSize: "20px !important",
                width: "1.5em !important",
                height: "1.5em !important",
                display: "inline-flex !important",
                visibility: "visible !important",
                opacity: "1 !important",
              },
            // Remove top margin from TextField inside Autocomplete
            "& .MuiAutocomplete-root .MuiTextField-root": {
              marginTop: "0 !important",
            },
            // Reduce spacing between dropdown options
            "& .MuiAutocomplete-paper": {
              padding: "4px 0 !important",
            },
            "& .MuiAutocomplete-listbox": {
              padding: "0 !important",
              "& li": {
                padding: "4px 12px !important",
                minHeight: "auto !important",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.04) !important",
                },
              },
            },
          }}
        >
          {/* Application Status */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Application Status</Typography>
            <MultipleSearchableSelectField
              name="applicationStatus"
              options={applicationStatusOptions}
              placeholder="Select Application Status"
              size="small"
            />
          </Box>

          {/* Compliance Status */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Compliance Status</Typography>
            <MultipleSearchableSelectField
              name="complianceStatus"
              options={complianceStatusOptions}
              placeholder="Select Compliance Status"
              size="small"
            />
          </Box>

          {/* Partner Bank */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Partner Bank</Typography>
            <MultipleSearchableSelectField
              name="partnerBank"
              options={partnerBankOptions}
              placeholder="Select Partner Bank"
              size="small"
            />
          </Box>

          {/* Country */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Country</Typography>
            <MultipleSearchableSelectField
              name="country"
              options={countryOptions}
              placeholder="Select Country"
              size="small"
            />
          </Box>

          {/* Compliance Person */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Compliance Person</Typography>
            <MultipleSearchableSelectField
              name="compliancePerson"
              options={compliancePersonOptions}
              placeholder="Select Compliance Person"
              size="small"
            />
          </Box>

          {/* Date Range */}

          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Date Range</Typography>

            <Box sx={{ display: "flex", gap: "12px" }}>
              <DateRangePickerField
                name="fromDate"
                label=""
                placeholder="From"
                selectionRange={{
                  startDate: null,
                  endDate: null,
                  key: "selection",
                }}
                sx={dateFieldSX}
              />

              <DateRangePickerField
                name="toDate"
                label=""
                placeholder="To"
                selectionRange={{
                  startDate: null,
                  endDate: null,
                  key: "selection",
                }}
                sx={dateFieldSX}
              />
            </Box>
          </Box>
        </Box>
      </CustomDrawer>
    </>
  );
}
