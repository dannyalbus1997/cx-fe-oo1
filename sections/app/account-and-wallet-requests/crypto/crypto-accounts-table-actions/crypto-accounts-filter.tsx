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
import { NETWORK_OPTIONS } from "../crypto.data";
import type { CryptoFilterValues } from "../crypto.interface";

interface CryptoAccountsFilterProps {
  open: boolean;
  onClose: () => void;
  onApply?: (filters: CryptoFilterValues) => void;
  onReset?: () => void;
}

const labelStyle = {
  fontSize: "14px",
  fontWeight: 500,
  color: "#212121",
  display: "block",
  marginBottom: "4px",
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


const parseDateRange = (
  dateRange: any
): { from: string | undefined; to: string | undefined } => {
  const parse = (val: any): string | undefined => {
    if (!val) return undefined;
    const d = val instanceof Date ? val : new Date(val);
    return isNaN(d.getTime()) ? undefined : dayjs(d).format("YYYY-MM-DD");
  };
  return {
    from: parse(dateRange?.startDate),
    to: parse(dateRange?.endDate),
  };
};

const CryptoAccountsFilter = ({
  open,
  onClose,
  onApply,
  onReset,
}: CryptoAccountsFilterProps) => {
  const methods = useFormLib({
    defaultValues: {
      network: null,
      submittedOn: null,
      approvalRejectionDate: null,
    },
  });

  const handleSubmitFilter = () => {
    const formValues = methods.getValues();
    const filters: CryptoFilterValues = {};

    const networkLabel: string | undefined = formValues.network?.label;
    if (networkLabel) {
      filters.network = networkLabel;
    }

    // Submitted On date range
    if (formValues.submittedOn) {
      const { from, to } = parseDateRange(formValues.submittedOn);
      if (from) filters.submittedOnFrom = from;
      if (to) filters.submittedOnTo = to;
    }

    // Approval / Rejection date range
    if (formValues.approvalRejectionDate) {
      const { from, to } = parseDateRange(formValues.approvalRejectionDate);
      if (from) filters.approvalRejectionDateFrom = from;
      if (to) filters.approvalRejectionDateTo = to;
    }

    if (Object.keys(filters).length === 0) {
      toast.error("Please select at least one filter");
      return;
    }

    toast.success("Filters applied successfully!");
    onApply?.(filters);
    onClose();
  };

  const handleResetFilter = () => {
    methods.reset({
      network: null,
      submittedOn: null,
      approvalRejectionDate: null,
    });
    toast.success("Filters reset successfully!");
    onReset?.();
    // Close the drawer after reset so the table refreshes visibly
    onClose();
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
      footerResetIcon={
        <RefreshIcon iconColor="#000000" width="20px" height="20px" />
      }
    >
      <FormProvider methods={methods.methods}>
        <Box
          sx={{
            "& .MuiAutocomplete-root .MuiOutlinedInput-root": {
              height: "38px !important",
            },
          }}
        >
          <Box mb={2}>
            <Typography sx={labelStyle}>Network</Typography>
            <SearchableSelect
              name="network"
              options={NETWORK_OPTIONS}
              placeholder="Select Network"
              size="small"
              getOptionLabel={(option) => option?.label || ""}
            />
          </Box>

          <Box mb={2}>
            <Typography sx={labelStyle}>Submitted On</Typography>
            <RHFDateRangePicker
              name="submittedOn"
              label=""
              placeholder="Submitted On"
              sx={dateFieldSX}
            />
          </Box>

          <Box mb={2}>
            <Typography sx={labelStyle}>Approval/Rejection Date</Typography>
            <RHFDateRangePicker
              name="approvalRejectionDate"
              label=""
              placeholder="Approval/Rejection Date"
              sx={dateFieldSX}
            />
          </Box>
        </Box>
      </FormProvider>
    </CustomDrawer>
  );
};

export default CryptoAccountsFilter;