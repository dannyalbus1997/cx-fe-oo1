"use client";

import { Box, Typography } from "@mui/material";
import {
  CustomDrawer,
  RefreshIcon,
  FormProvider,
  SearchableSelect,
  RHFDateRangePicker,
} from "@root/components";
import { useFormLib } from "@root/utils/hooks/use-form-lib";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import { CURRENCY_OPTIONS } from "../fiat.data";
import type { FilterValues } from "../fiat.interface";

interface FiatAccountsFilterProps {
  open: boolean;
  onClose: () => void;
  onApply?: (filters: FilterValues) => void;
  onReset?: () => void;
}

const labelStyle = {
  fontSize: "14px",
  fontWeight: 500,
  color: "#212121",
  display: "block",
  marginBottom: "4px"
};

const dateFieldSX = {
  width: "100%",
  "& .MuiOutlinedInput-root": {
    height: "38px",
    fontSize: "14px",
    backgroundColor: "#fff",
    "& fieldset": { borderColor: "#e0e0e0" },
    "&:hover fieldset": { borderColor: "#bdbdbd" },
    "&.Mui-focused fieldset": { borderColor: "#e0e0e0" },
  },
  "& .MuiOutlinedInput-input": { padding: "8px 12px", fontSize: "14px" },
  "& .MuiInputAdornment-root svg": { fontSize: "18px", color: "#757575" },
};

const FiatAccountsFilter = ({
  open,
  onClose,
  onApply,
  onReset,
}: FiatAccountsFilterProps) => {
  const methods = useFormLib({
    defaultValues: {
      currency: null,
      submittedOn: null,
      approvalRejectionDate: null,
    },
  });

  const handleSubmitFilter = () => {
    const formValues = methods.getValues();
    const filters: FilterValues = {};

    // Handle currency filter - convert label to currencyCode
    if (formValues.currency?.label) {
      filters.currencyCode = formValues.currency.label;
    }

    // Handle submittedOn date range
    if (formValues.submittedOn) {
      const dateRange = formValues.submittedOn;
      if (dateRange?.startDate) {
        const startDate = dateRange.startDate instanceof Date 
          ? dateRange.startDate 
          : new Date(dateRange.startDate);
        if (!isNaN(startDate.getTime())) {
          filters.submittedOnFrom = dayjs(startDate).format("YYYY-MM-DD");
        }
      }
      if (dateRange?.endDate) {
        const endDate = dateRange.endDate instanceof Date 
          ? dateRange.endDate 
          : new Date(dateRange.endDate);
        if (!isNaN(endDate.getTime())) {
          filters.submittedOnTo = dayjs(endDate).format("YYYY-MM-DD");
        }
      }
    }

    // Handle approvalRejectionDate date range
    if (formValues.approvalRejectionDate) {
      const dateRange = formValues.approvalRejectionDate;
      if (dateRange?.startDate) {
        const startDate = dateRange.startDate instanceof Date 
          ? dateRange.startDate 
          : new Date(dateRange.startDate);
        if (!isNaN(startDate.getTime())) {
          filters.approvalRejectionDateFrom = dayjs(startDate).format("YYYY-MM-DD");
        }
      }
      if (dateRange?.endDate) {
        const endDate = dateRange.endDate instanceof Date 
          ? dateRange.endDate 
          : new Date(dateRange.endDate);
        if (!isNaN(endDate.getTime())) {
          filters.approvalRejectionDateTo = dayjs(endDate).format("YYYY-MM-DD");
        }
      }
    }

    const hasFilters = Object.keys(filters).length > 0;

    if (hasFilters) {
      toast.success("Filters applied successfully!");
      onApply?.(filters);
      onClose();
    } else {
      toast.error("Please select at least one filter");
    }
  };

  const handleResetFilter = () => {
    methods.reset({
      currency: null,
      submittedOn: null,
      approvalRejectionDate: null,
    });
    toast.success("Filters reset successfully!");
    onReset?.();
  };

  return (
    <CustomDrawer
      isDrawerOpen={open}
      onClose={onClose}
      title="Filters"
      footer
      isFooterSection
      isCancel
      isOk
      okText="Apply Filters"
      cancelText="Cancel"
      submitHandler={handleSubmitFilter}
      cancelBtnHandler={onClose}
      showResetIcon
      onFooterActionSubmit={handleResetFilter}
      footerResetIcon={<RefreshIcon iconColor="#000000" width="20px" height="20px" />}
    >
      <FormProvider methods={methods.methods}>
        <Box sx={{ "& .MuiAutocomplete-root .MuiOutlinedInput-root": { height: "38px !important" } }}>
          <Box mb={2}>
            <Typography sx={labelStyle}>Currency</Typography>
            <SearchableSelect
              name="currency"
              options={CURRENCY_OPTIONS}
              placeholder="Select Currency"
              size="small"
              getOptionLabel={(option) => option?.label || ""}
            />
          </Box>

          <Box mb={2}>
            <Typography sx={labelStyle}>Submitted On</Typography>
            <RHFDateRangePicker name="submittedOn" label="" placeholder="Submitted On" sx={dateFieldSX} />
          </Box>

          <Box mb={2}>
            <Typography sx={labelStyle}>Approval/Rejection Date</Typography>
            <RHFDateRangePicker name="approvalRejectionDate" label="" placeholder="Approval/Rejection Date" sx={dateFieldSX} />
          </Box>
        </Box>
      </FormProvider>
    </CustomDrawer>
  );
};

export default FiatAccountsFilter;