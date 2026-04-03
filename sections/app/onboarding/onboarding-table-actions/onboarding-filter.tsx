"use client";

import { Box, Typography } from "@mui/material";
import {
  CustomDrawer,
  RefreshIcon,
  FormProvider,
  SearchableSelectMultiple,
  RHFDateRangePicker,
} from "@root/components";
import { useFormLib } from "@root/utils/hooks/use-form-lib";
import { useEffect } from "react";
import dayjs from "dayjs";
import { Country } from "country-state-city";

interface OnboardingFilterProps {
  open: boolean;
  onClose: () => void;
  onApply?: (filters: any) => void;
  onReset?: () => void;
  appliedFilters?: any;
}

const defaultFilterValues = {
  applicationStatus: [],
  complianceStatus: [],
  partnerBank: [],
  country: [],
  compliancePerson: [],
  fromDate: null,
  toDate: null,
};

export default function OnboardingFilter({
  open,
  onClose,
  onApply,
  onReset,
  appliedFilters = {},
}: OnboardingFilterProps) {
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


  const compliancePersonOptions = [
    { _id: "1", label: "Jenny Wilson" },
    { _id: "2", label: "John" },
    { _id: "3", label: "Joe" },
  ];

  // Transform applied filters from strings back to array format for SearchableSelectMultiple
  const transformAppliedFilters = (filters: any) => {
    const transformed: any = { ...defaultFilterValues };

    // Transform applicationStatus string to array format
    if (
      filters.applicationStatus &&
      typeof filters.applicationStatus === "string"
    ) {
      const option = applicationStatusOptions.find(
        (opt) => opt.label === filters.applicationStatus,
      );
      if (option) {
        transformed.applicationStatus = [option];
      }
    } else if (Array.isArray(filters.applicationStatus)) {
      transformed.applicationStatus = filters.applicationStatus;
    }

    // Transform complianceStatus string to array format
    if (
      filters.complianceStatus &&
      typeof filters.complianceStatus === "string"
    ) {
      const option = complianceStatusOptions.find(
        (opt) => opt.label === filters.complianceStatus,
      );
      if (option) {
        transformed.complianceStatus = [option];
      }
    } else if (Array.isArray(filters.complianceStatus)) {
      transformed.complianceStatus = filters.complianceStatus;
    }

    // Transform partnerBank string to array format
    if (filters.partnerBank && typeof filters.partnerBank === "string") {
      const option = partnerBankOptions.find(
        (opt) => opt.label === filters.partnerBank,
      );
      if (option) {
        transformed.partnerBank = [option];
      }
    } else if (Array.isArray(filters.partnerBank)) {
      transformed.partnerBank = filters.partnerBank;
    }

    // Transform country string to array format
    if (filters.country && typeof filters.country === "string") {
      const option = Country.getAllCountries().find(
        (opt) => opt.name === filters.country,
      );
      if (option) {
        transformed.country = [option];
      }
    } else if (Array.isArray(filters.country)) {
      transformed.country = filters.country;
    }

    // Transform compliancePerson string to array format
    if (
      filters.compliancePerson &&
      typeof filters.compliancePerson === "string"
    ) {
      const option = compliancePersonOptions.find(
        (opt) => opt.label === filters.compliancePerson,
      );
      if (option) {
        transformed.compliancePerson = [option];
      }
    } else if (Array.isArray(filters.compliancePerson)) {
      transformed.compliancePerson = filters.compliancePerson;
    }

    // Map date fields (dateFrom/dateTo from API to fromDate/toDate for form)
    if (filters.dateFrom) {
      transformed.fromDate = filters.dateFrom;
    }
    if (filters.dateTo) {
      transformed.toDate = filters.dateTo;
    }

    return transformed;
  };

  // Transform applied filters to the format expected by form fields
  const transformedFilters = transformAppliedFilters(appliedFilters);

  const filterMethods = useFormLib({
    defaultValues: {
      ...defaultFilterValues,
      ...transformedFilters,
    },
  });

  // Reset form when appliedFilters change
  useEffect(() => {
    if (open) {
      const transformed = transformAppliedFilters(appliedFilters);
      filterMethods.reset({
        ...defaultFilterValues,
        ...transformed,
      });
    }
  }, [open, appliedFilters]);

  const handleCloseDrawer = () => {
    onClose();
  };

  const handleApplyFilters = () => {
    const formValues = filterMethods.getValues();

    // Convert date range to dateFrom and dateTo
    const filters: any = {};

    if (formValues.applicationStatus?.[0]?.label) {
      filters.applicationStatus = formValues.applicationStatus[0].label;
    }
    if (formValues.complianceStatus?.[0]?.label) {
      filters.complianceStatus = formValues.complianceStatus[0].label;
    }
    if (formValues.partnerBank?.[0]?.label) {
      filters.partnerBank = formValues.partnerBank[0].label;
    }
    if (formValues.country?.[0]?.name) {
      filters.country = formValues.country[0].name;
    }
    if (formValues.compliancePerson?.[0]?.label) {
      filters.compliancePerson = formValues.compliancePerson[0].label;
    }
    if (formValues.fromDate) {
      const date =
        typeof formValues.fromDate === "string"
          ? formValues.fromDate
          : formValues.fromDate?.startDate || formValues.fromDate;
      if (date) {
        filters.dateFrom = dayjs(date).format("YYYY-MM-DD");
      }
    }
    if (formValues.toDate) {
      const date =
        typeof formValues.toDate === "string"
          ? formValues.toDate
          : formValues.toDate?.endDate || formValues.toDate;
      if (date) {
        filters.dateTo = dayjs(date).format("YYYY-MM-DD");
      }
    }

    onApply?.(filters);
  };

  const handleResetFilter = () => {
    filterMethods.reset(defaultFilterValues);
    onReset?.();
  };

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
    <CustomDrawer
      isDrawerOpen={open}
      onClose={handleCloseDrawer}
      title="Filters"
      footer={true}
      isFooterSection={true}
      isCancel={true}
      isOk={true}
      okText="Apply Filters"
      cancelText="Cancel"
      submitHandler={handleApplyFilters}
      cancelBtnHandler={handleCloseDrawer}
      showResetIcon={true}
      onFooterActionSubmit={handleResetFilter}
      footerResetIcon={
        <RefreshIcon iconColor="#000000" width="20px" height="20px" />
      }
    >
      <Box>
        <FormProvider methods={filterMethods.methods}>
          {/* Application Status */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Application Status</Typography>
            <SearchableSelectMultiple
              name="applicationStatus"
              options={applicationStatusOptions}
              size="small"
              placeholder="Select Application Status"
              getOptionLabel={(option) => option?.label || ""}
            />
          </Box>

          {/* Compliance Status */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Compliance Status</Typography>
            <SearchableSelectMultiple
              name="complianceStatus"
              options={complianceStatusOptions}
              size="small"
              placeholder="Select Compliance Status"
              getOptionLabel={(option) => option?.label || ""}
            />
          </Box>

          {/* Partner Bank */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Partner Bank</Typography>
            <SearchableSelectMultiple
              name="partnerBank"
              options={partnerBankOptions}
              size="small"
              placeholder="Select Partner Bank"
              getOptionLabel={(option) => option?.label || ""}
            />
          </Box>

          {/* Country */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Country</Typography>
            <SearchableSelectMultiple
              name="country"
              placeholder="Select Country"
              size="small"
              options={Country.getAllCountries()}
              getOptionLabel={(c: any): string => {
                if (!c) return "";
                return c?.name || c?.country || "";
              }}
              isOptionEqualToValue={(o, v) => o?.isoCode === v?.isoCode}
            />
          </Box>

          {/* Compliance Person */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Compliance Person</Typography>
            <SearchableSelectMultiple
              name="compliancePerson"
              options={compliancePersonOptions}
              size="small"
              placeholder="Select Compliance Person"
              getOptionLabel={(option) => option?.label || ""}
            />
          </Box>

          {/* Date Range */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Date Range</Typography>
            <Box sx={{ display: "flex", gap: "12px" }}>
              <RHFDateRangePicker
                name="fromDate"
                label=""
                size="medium"
                placeholder="Start Date - End Date"
                sx={dateFieldSX}
              />
            </Box>
          </Box>
        </FormProvider>
      </Box>
    </CustomDrawer>
  );
}
