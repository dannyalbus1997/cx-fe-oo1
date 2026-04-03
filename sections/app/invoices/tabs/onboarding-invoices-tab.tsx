"use client";

import { useMemo, useState } from "react";

import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import { Box, Stack } from "@mui/material";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import {
  BoxLayout,
  Button,
  CommonSearch,
  CustomDrawer,
  FormProvider,
  CustomTable,
  RefreshIcon,
  RhfDatePicker,
  RhfSelect,
  StackLayout,
} from "@root/components";
import {
  INVOICES_TABLE_COLUMNS,
  INVOICES_TABLE_DATA,
} from "@root/sections/app/invoices/data/invoices-table.data";

import InvoicesDownloadDropdown from "../components/invoices-download-dropdown";
import InvoicesSummaryCard from "../components/invoices-summary-card";
import { parseInvoiceDate, parseMonthYearDate } from "../utils/parse-invoice-date";
import { paths } from "@root/path";

const PAGE_LIMIT = 10;

interface InvoiceFiltersForm {
  status: string;
  partnerBank: string;
  from: Date | null;
  to: Date | null;
}

const DEFAULT_FILTERS: InvoiceFiltersForm = {
  status: "",
  partnerBank: "",
  from: null,
  to: null,
};

const normalizeStartOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const normalizeEndOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);

function OnboardingInvoicesTab() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] =
    useState<InvoiceFiltersForm>(DEFAULT_FILTERS);

  const router = useRouter();

  const filterMethods = useForm<InvoiceFiltersForm>({
    defaultValues: DEFAULT_FILTERS,
  });

  const { handleSubmit, reset } = filterMethods;

  const partnerBankOptions = useMemo(() => {
    const set = new Set<string>();
    INVOICES_TABLE_DATA.forEach((item) => {
      if (item.partnerBank) set.add(item.partnerBank);
    });
    return Array.from(set);
  }, []);

  const filteredData = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const fromDate = appliedFilters.from
      ? normalizeStartOfDay(appliedFilters.from)
      : null;
    const toDate = appliedFilters.to
      ? normalizeEndOfDay(appliedFilters.to)
      : null;

    return INVOICES_TABLE_DATA.filter((item) => {
      if (q) {
        const haystack = [
          item.invoice,
          item.accountTitle,
          item.partnerBank,
          item.type,
          item.month,
          item.status,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (appliedFilters.status) {
        if (
          item.status?.toLowerCase?.() !== appliedFilters.status.toLowerCase()
        ) {
          return false;
        }
      }

      if (appliedFilters.partnerBank) {
        if (item.partnerBank !== appliedFilters.partnerBank) return false;
      }

      if (fromDate || toDate) {
        const invoiceDate =
          parseInvoiceDate(item.amount) ?? parseMonthYearDate(item.month);
        if (!invoiceDate) return false;
        if (fromDate && invoiceDate < fromDate) return false;
        if (toDate && invoiceDate > toDate) return false;
      }

      return true;
    });
  }, [appliedFilters.from, appliedFilters.partnerBank, appliedFilters.status, appliedFilters.to, searchText]);

  const totalCount = filteredData.length;
  const pendingCount = filteredData.filter(
    (item) => item.status?.toLowerCase?.() !== "paid",
  ).length;
  const paidCount = filteredData.filter(
    (item) => item.status?.toLowerCase?.() === "paid",
  ).length;

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_LIMIT));

  const pagedData = useMemo(() => {
    const start = (currentPage - 1) * PAGE_LIMIT;
    const end = start + PAGE_LIMIT;
    return filteredData.slice(start, end);
  }, [currentPage, filteredData]);

  const handleCreateInvoice = () => {
    router.push(`${paths.invoices.createInvoice}?type=add`);
  };

  const handleOpenFilterDrawer = () => setIsFilterDrawerOpen(true);
  const handleCloseFilterDrawer = () => setIsFilterDrawerOpen(false);

  const handleApplyFilters = handleSubmit((values) => {
    setAppliedFilters({
      status: values.status,
      partnerBank: values.partnerBank,
      from: values.from,
      to: values.to,
    });
    setCurrentPage(1);
    handleCloseFilterDrawer();
  });

  const handleResetFilters = () => {
    reset(DEFAULT_FILTERS);
    setAppliedFilters({ ...DEFAULT_FILTERS });
    setCurrentPage(1);
  };

  const handleEditClick = (invoiceId: number) => {
    router.push(`${paths.invoices.createInvoice}?type=edit&id=${invoiceId}`);
  };

  const handleViewClick = (invoiceId: number) => {
    router.push(paths.invoices.viewInvoice(invoiceId));
  };

  return (
    <Box
      sx={{
        bgcolor: "common.white",
        borderRadius: "16px",
        boxShadow: "0px 2px 14px rgba(15, 23, 42, 0.06)",
        border: "1px solid",
        borderColor: "grayscale.200",
        px: 2,
        py: 2,
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", md: "center" }}
        spacing={2}
      >
        <BoxLayout customStyles={{ width: { xs: "100%", md: 280 } }}>
          <CommonSearch
            label="Search..."
            startAdornment
            endAdornment={false}
            width="100%"
            setSearchBy={(value: string) => {
              setSearchText(value);
              setCurrentPage(1);
            }}
          />
        </BoxLayout>

        <Stack
          direction="row"
          spacing={1.25}
          justifyContent={{ xs: "flex-start", md: "flex-end" }}
          flexWrap="wrap"
        >
          <InvoicesDownloadDropdown
            rows={filteredData}
            filenamePrefix="invoices-onboarding"
          />
          <Button
            variant="outlined"
            color="inherit"
            size="small"
            startIcon={<TuneOutlinedIcon />}
            sx={{ textTransform: "none" }}
            onClick={handleOpenFilterDrawer}
          >
            Filter
          </Button>
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={handleCreateInvoice}
            sx={{
              textTransform: "none",
              backgroundColor: "grayscale.900",
              "&:hover": { backgroundColor: "grayscale.800" },
            }}
          >
            Create Invoice
          </Button>
        </Stack>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{ mt: 2.5 }}
      >
        <Box sx={{ flex: 1 }}>
          <InvoicesSummaryCard
            title="Total"
            invoiceCount={totalCount}
            amounts={{ gbp: 0, usd: 0, eur: 0, aed: 0 }}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <InvoicesSummaryCard
            title="Pending"
            invoiceCount={pendingCount}
            amounts={{ gbp: 0, usd: 0, eur: 0, aed: 0 }}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <InvoicesSummaryCard
            title="Paid"
            invoiceCount={paidCount}
            amounts={{ gbp: 0, usd: 0, eur: 0, aed: 0 }}
          />
        </Box>
      </Stack>

      <Box sx={{ mt: 2 }}>
        <CustomTable
          columns={INVOICES_TABLE_COLUMNS(
            undefined,
            handleViewClick,
            undefined,
            handleEditClick,
          )}
          data={pagedData}
          isLoading={false}
          isError={false}
          isSuccess={true}
          isFetching={false}
          isPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page: number) => setCurrentPage(page)}
          showSerialNo={true}
          serialNoTitle="Sr. No."
          paginationLimit={PAGE_LIMIT}
          rootSX={{ borderRadius: "12px" }}
        />
      </Box>

      <CustomDrawer
        isDrawerOpen={isFilterDrawerOpen}
        onClose={handleCloseFilterDrawer}
        title="Filters"
        footer={true}
        isFooterSection={true}
        isCancel={true}
        isOk={true}
        okText="Apply"
        cancelText="Cancel"
        submitHandler={handleApplyFilters}
        cancelBtnHandler={handleCloseFilterDrawer}
        showResetIcon={true}
        onFooterActionSubmit={handleResetFilters}
        footerResetIcon={
          <RefreshIcon iconColor="#000000" width="20px" height="20px" />
        }
      >
        <FormProvider methods={filterMethods}>
          <StackLayout spacing={3} customStyles={{ mt: 2 }}>
            <RhfSelect
              name="status"
              outerLabel="Status"
              placeholder="Select"
              options={["Paid", "Unpaid"]}
            />
            <RhfSelect
              name="partnerBank"
              outerLabel="Partner Bank"
              placeholder="Select"
              options={partnerBankOptions}
            />

            <StackLayout spacing={0}>
              <StackLayout direction="row" spacing={2} customStyles={{ mt: 1 }}>
                <StackLayout customStyles={{ flex: 1 }}>
                  <RhfDatePicker name="from" label="From" fullWidth />
                </StackLayout>
                <StackLayout customStyles={{ flex: 1 }}>
                  <RhfDatePicker name="to" label="To" fullWidth />
                </StackLayout>
              </StackLayout>
            </StackLayout>
          </StackLayout>
        </FormProvider>
      </CustomDrawer>
    </Box>
  );
}

export default OnboardingInvoicesTab;
