"use client";

import { useMemo, useState } from "react";

import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import { Box, Stack, MenuItem, Typography } from "@mui/material";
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
  TableIconActions,
  CustomTypography,
} from "@root/components";
import ThreeDotsIcon from "@root/components/icons/ThreeDotsIcon";

import InvoicesDownloadDropdown from "../components/invoices-download-dropdown";
import InvoicesSummaryCard from "../components/invoices-summary-card";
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

interface MonthlyFeesInvoiceItem {
  id: number;
  invoice: string;
  accountTitle: string;
  partnerBank: string;
  type: string;
  amount: string;
  currency: string;
  month: string;
  status: string;
}

const MONTHLY_FEES_TABLE_DATA: MonthlyFeesInvoiceItem[] = [];

const MONTHLY_FEES_TABLE_COLUMNS = (
  onEditClick?: (invoiceId: number) => void,
  onViewClick?: (invoiceId: number) => void,
): any => [
  {
    id: "invoice",
    accessorFn: (row: MonthlyFeesInvoiceItem) => row.invoice,
    header: "Invoice",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "accountTitle",
    accessorFn: (row: MonthlyFeesInvoiceItem) => row.accountTitle,
    header: "Account Title",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "partnerBank",
    accessorFn: (row: MonthlyFeesInvoiceItem) => row.partnerBank,
    header: "Partner Bank",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "type",
    accessorFn: (row: MonthlyFeesInvoiceItem) => row.type,
    header: "Type",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "amount",
    accessorFn: (row: MonthlyFeesInvoiceItem) => row.amount,
    header: "Amount",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "currency",
    accessorFn: (row: MonthlyFeesInvoiceItem) => row.currency,
    header: "Currency",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "month",
    accessorFn: (row: MonthlyFeesInvoiceItem) => row.month,
    header: "Month",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "status",
    accessorFn: (row: MonthlyFeesInvoiceItem) => row.status,
    header: "Status",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "actions",
    accessorFn: (row: MonthlyFeesInvoiceItem) => row,
    header: "Actions",
    cell: (info: any) => {
      const row = info.row.original;
      const isPaid = row.status.toLowerCase() === "paid";
      return (
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
          }}
        >
          <TableIconActions
            icon={
              <ThreeDotsIcon
                width="20px"
                height="20px"
                iconColor="grayscale.500"
              />
            }
            selectButtonProps={{
              size: "small",
              sx: {
                padding: "4px",
                color: "grayscale.500",
              },
            }}
          >
            <MenuItem
              onClick={() => {
                onViewClick?.(row.id);
              }}
            >
              <CustomTypography
                variant="body2"
                color="grayscale.900"
                fontSize="16px"
              >
                View
              </CustomTypography>
            </MenuItem>
            <MenuItem
              onClick={() => {
                onEditClick?.(row.id);
              }}
              disabled={isPaid}
            >
              <CustomTypography
                variant="body2"
                color="grayscale.900"
                fontSize="16px"
              >
                Edit
              </CustomTypography>
            </MenuItem>
          </TableIconActions>
        </Box>
      );
    },
    isSortable: false,
  },
];

function MonthlyFeesInvoicesTab() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const router = useRouter();

  const filterMethods = useForm<InvoiceFiltersForm>({
    defaultValues: DEFAULT_FILTERS,
  });

  const { handleSubmit, reset } = filterMethods;

  const totalCount = MONTHLY_FEES_TABLE_DATA.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_LIMIT));

  const pagedData = useMemo(() => {
    const start = (currentPage - 1) * PAGE_LIMIT;
    const end = start + PAGE_LIMIT;
    return MONTHLY_FEES_TABLE_DATA.slice(start, end);
  }, [currentPage]);

  const handleOpenFilterDrawer = () => setIsFilterDrawerOpen(true);
  const handleCloseFilterDrawer = () => setIsFilterDrawerOpen(false);

  const handleApplyFilters = handleSubmit(() => {
    setCurrentPage(1);
    handleCloseFilterDrawer();
  });

  const handleResetFilters = () => {
    reset(DEFAULT_FILTERS);
    setCurrentPage(1);
  };

  const handleCreateInvoice = () => {
    router.push(`${paths.invoices.createInvoice}?type=add`);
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
              void value;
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
            rows={[]}
            filenamePrefix="invoices-monthly-fees"
            disabled={false}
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
            invoiceCount={0}
            amounts={{ gbp: 0, usd: 0, eur: 0, aed: 0 }}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <InvoicesSummaryCard
            title="Pending"
            invoiceCount={0}
            amounts={{ gbp: 0, usd: 0, eur: 0, aed: 0 }}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <InvoicesSummaryCard
            title="Paid"
            invoiceCount={0}
            amounts={{ gbp: 0, usd: 0, eur: 0, aed: 0 }}
          />
        </Box>
      </Stack>

      <Box sx={{ mt: 2 }}>
        <CustomTable
          columns={MONTHLY_FEES_TABLE_COLUMNS(handleEditClick, handleViewClick)}
          data={pagedData}
          isLoading={false}
          isError={false}
          isSuccess={true}
          isFetching={false}
          isPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          showSerialNo={true}
          serialNoTitle="Sr. No."
          paginationLimit={PAGE_LIMIT}
          noContentFoundProps={{
            imageVisibility: false,
            messageVisibility: true,
            message: (
              <Typography variant="textSm" color="grayscale.500">
                No Data Found
              </Typography>
            ),
            height: "160px",
            sx: { py: 2 },
          }}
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
              options={[]}
            />
            <StackLayout direction="row" spacing={2} customStyles={{ mt: 1 }}>
              <StackLayout customStyles={{ flex: 1 }}>
                <RhfDatePicker name="from" label="From" fullWidth />
              </StackLayout>
              <StackLayout customStyles={{ flex: 1 }}>
                <RhfDatePicker name="to" label="To" fullWidth />
              </StackLayout>
            </StackLayout>
          </StackLayout>
        </FormProvider>
      </CustomDrawer>
    </Box>
  );
}

export default MonthlyFeesInvoicesTab;
