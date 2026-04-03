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
import { Country } from "country-state-city";
import dayjs from "dayjs";
import toast from "react-hot-toast";

interface AccountsFilterProps {
  open: boolean;
  onClose: () => void;
  onApply?: (filters: any) => void;
  onReset?: () => void;
}

const AccountsFilter = ({
  open,
  onClose,
  onApply,
  onReset,
}: AccountsFilterProps) => {
  // Filter options matching API response values
  const applicationStatusOptions = [
    { _id: "1", label: "Lead" },
    { _id: "2", label: "Application Approved" },
    { _id: "3", label: "Application Rejected" },
    { _id: "4", label: "Under Review" },
    { _id: "5", label: "Blocked" },
    { _id: "6", label: "Freezing Order" },
    { _id: "7", label: "Offboarded" },
    { _id: "7", label: "Active" },
  ];

  const complianceStatusOptions = [
    { _id: "1", label: "Not Started" },
    { _id: "2", label: "Screening" },
    { _id: "3", label: "Approved" },
    { _id: "4", label: "Awaiting Customer Response" },
    { _id: "5", label: "Completed" },
  ];


  const compliancePersonOptions = [
    { _id: "1", label: "Jenny Wilson" },
    { _id: "2", label: "John" },
    { _id: "3", label: "Joe" },
  ];

  const methods = useFormLib({
    defaultValues: {
      applicationStatus: [],
      complianceStatus: [],
      country: [],
      compliancePerson: [],
      fromDate: null,
      toDate: null,
    },
  });

  const handleCloseDrawer = () => {
    onClose();
  };

  const handleSubmitFilter = () => {
    const formValues = methods.getValues();

    // Transform form values to API format
    const filters: any = {};

    // Extract label from single select objects
    if (formValues.applicationStatus?.[0]?.label) {
      filters.applicationStatus = formValues.applicationStatus[0].label;
    }
    if (formValues.complianceStatus?.[0]?.label) {
      filters.complianceStatus = formValues.complianceStatus[0].label;
    }
    if (formValues.country?.[0]?.name) {
      filters.country = formValues.country[0].name;
    }
    if (formValues.compliancePerson?.[0]?.label) {
      filters.compliancePerson = formValues.compliancePerson[0].label;
    }

    // Format dates to YYYY-MM-DD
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

    const hasFilters = Object.keys(filters).length > 0;

    if (hasFilters) {
      toast.success("Filters applied successfully!");
    } else {
      toast.error("Please select at least one filter");
    }

    onApply?.(filters);
    onClose();
  };

  const handleResetFilter = () => {
    methods.reset({
      applicationStatus: null,
      complianceStatus: null,
      country: null,
      compliancePerson: null,
      fromDate: null,
      toDate: null,
    });
    toast.success("Filters reset successfully!");
    onReset?.();
  };

  const labelStyle = {
    fontSize: "14px",
    fontWeight: 500,
    color: "#212121",

    display: "block",
  };

  const fieldContainerStyle = {
    mb: 2,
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
      submitHandler={handleSubmitFilter}
      cancelBtnHandler={handleCloseDrawer}
      showResetIcon={true}
      onFooterActionSubmit={handleResetFilter}
      footerResetIcon={
        <RefreshIcon iconColor="#000000" width="20px" height="20px" />
      }
    >
      <FormProvider methods={methods.methods}>
        <Box>
          {/* Application Status */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Application Status</Typography>
            <SearchableSelectMultiple
              name="applicationStatus"
              options={applicationStatusOptions}
              placeholder="Select Application Status"
              size="small"
              getOptionLabel={(option) => option?.label || ""}
            />
          </Box>

          {/* Compliance Status */}
          <Box sx={fieldContainerStyle}>
            <Typography sx={labelStyle}>Compliance Status</Typography>
            <SearchableSelectMultiple
              name="complianceStatus"
              options={complianceStatusOptions}
              placeholder="Select Compliance Status"
              size="small"
              getOptionLabel={(option) => option?.label || ""}
            />
          </Box>

          {/* Partner Bank */}
          {/* <Box sx={fieldContainerStyle}>
          <Typography sx={labelStyle}>Service Provider</Typography>
          <MultipleSearchableSelectField
            name="partnerBank"
            options={partnerBankOptions}
            placeholder="Select Partner Bank"
            size="small"
          />
        </Box> */}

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
              placeholder="Select Compliance Person"
              size="small"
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
                placeholder="Start Date - End Date"
                sx={dateFieldSX}
              />
            </Box>
          </Box>
        </Box>
      </FormProvider>
    </CustomDrawer>
  );
};

export default AccountsFilter;
