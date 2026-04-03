import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { Menu, MenuItem, } from "@mui/material";
import {
  CommonCard,
  CommonSearch,
  ContainerGridLayout,
  CustomDrawer,
  CustomLabel,
  CustomTable,
  FilterButton,
  FilterButtonIcon,
  FormProvider,
  ItemGridLayout,
  RefreshIcon,
  RhfDatePicker,
  SearchableSelect,
  StackLayout
} from "@root/components";
import {
  useGetActivityLogsOnboardingQuery,
  useLazyGetActivityLogsOnboardingQuery,
} from '@root/services/app/onboarding-api';
import { EXPORT_FILE_TYPE, EXPORT_TYPE } from '@root/utils/constants';
import { downloadFile } from '@root/utils/helper/download-file';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import toast from 'react-hot-toast';
import type { CasesFilterForm } from "./logs.data";
import { CASES_TABLE_COLUMNS, COUNTRY_OPTIONS } from "./logs.data";

const LogsTab = () => {
  const searchParams = useSearchParams();
  const companyId = searchParams.get("clientId");

  const [searchText, setSearchText] = useState("");
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;
  const [appliedFilters, setAppliedFilters] = useState<CasesFilterForm>({
    country: null,
    from: null,
    to: null,
  });

  const activityLogsQueryArgs = useMemo(() => {
    const dateFrom = appliedFilters.from
      ? appliedFilters.from.toISOString().split("T")[0]
      : undefined;
    const dateTo = appliedFilters.to
      ? appliedFilters.to.toISOString().split("T")[0]
      : undefined;

    return {
      page: currentPage,
      limit,
      search: searchText ?? "",
      companyId: companyId ?? "",
      country: appliedFilters.country?._id ?? undefined,
      dateFrom,
      dateTo,
    };
  }, [appliedFilters.country, appliedFilters.from, appliedFilters.to, companyId, currentPage, searchText]);

  const {
    data: activityLogsData,
    isLoading,
    isFetching,
    isError,
    isSuccess,
  } = useGetActivityLogsOnboardingQuery(activityLogsQueryArgs, {
    skip: !companyId,
  });

  const [triggerActivityLogsDownload] =
    useLazyGetActivityLogsOnboardingQuery();

  const filterMethods = useForm<CasesFilterForm>({
    defaultValues: {
      country: null,
      from: null,
      to: null,
    },
  });

  const { handleSubmit, reset } = filterMethods;

  const isMenuOpen = Boolean(menuAnchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setMenuAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
  };

  const handleDownloadExcel = async () => {
    handleMenuClose();
    if (!companyId) {
      toast.error("Client is required to export logs.");
      return;
    }
    try {
      const result = await triggerActivityLogsDownload({
        format: "excel",
        companyId,
      }).unwrap();

      if (result instanceof Blob) {
        downloadFile(
          result,
          `activity-logs-${Date.now()}.xlsx`,
          EXPORT_FILE_TYPE[EXPORT_TYPE.XLS],
        );
        toast.success("File downloaded successfully");
      }
    } catch (error: any) {
      toast.error(
        error?.data?.message ?? "Failed to download file. Please try again.",
      );
    }
  };

  const handleDownloadPDF = async () => {
    handleMenuClose();
    if (!companyId) {
      toast.error("Client is required to export logs.");
      return;
    }
    try {
      const result = await triggerActivityLogsDownload({
        format: "pdf",
        companyId,
      }).unwrap();

      if (result instanceof Blob) {
        downloadFile(
          result,
          `activity-logs-${Date.now()}.pdf`,
          EXPORT_FILE_TYPE[EXPORT_TYPE.PDF],
        );
        toast.success("File downloaded successfully");
      }
    } catch (error: any) {
      toast.error(
        error?.data?.message ?? "Failed to download file. Please try again.",
      );
    }
  };

  const handleOpenFilterDrawer = () => setIsFilterDrawerOpen(true);
  const handleCloseFilterDrawer = () => setIsFilterDrawerOpen(false);

  const handleApplyFilters = handleSubmit((values) => {
    setAppliedFilters({
      country: values.country,
      from: values.from,
      to: values.to,
    });
    setCurrentPage(1);
    handleCloseFilterDrawer();
  });

  const handleResetFilters = () => {
    reset({
      country: null,
      from: null,
      to: null,
    });
    setAppliedFilters({
      country: null,
      from: null,
      to: null,
    });
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchText(value ?? "");
    setCurrentPage(1);
  };

  const totalPages = Math.max(
    1,
    Math.ceil((activityLogsData?.data?.meta?.total ?? 0) / limit),
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <ContainerGridLayout spacing={{ xs: 2, sm: 2, md: 2 }}>
      <ItemGridLayout xs={12}>
        <CommonCard
          customStyles={{
            mt: 2,
            p: 0,
          }}
        >
          <StackLayout
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            spacing={1.5}
            customStyles={{ p: 2, pb: 1 }}
          >
            <CommonSearch
              label="Search..."
              startAdornment
              setSearchBy={handleSearchChange}
            />
            <StackLayout
              direction="row"
              alignItems="center"
              spacing={1}
              customStyles={{ alignSelf: { xs: "stretch", sm: "center" }, justifyContent: "flex-end" }}
            >
              <FilterButton
                variant="commonWhite"
                endIcon={isMenuOpen ? <KeyboardArrowUpIcon sx={{ color: "grayscale.600" }} /> : <KeyboardArrowDownIcon sx={{ rotate: 180, color: "grayscale.600" }} />}
                onClick={handleMenuOpen}
                aria-controls={isMenuOpen ? "logs-download-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={isMenuOpen ? "true" : undefined}
                style={{ minWidth: 130 }}
                startIcon={false}
              >
                Download
              </FilterButton>
              <Menu
                id="logs-download-menu"
                anchorEl={menuAnchorEl}
                open={isMenuOpen}
                onClose={handleMenuClose}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                sx={{
                  "& .MuiPaper-root": {
                    borderRadius: 1,
                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
                    minWidth: 180,
                  },
                  "& .MuiMenuItem-root": {
                    fontSize: "14px",
                    padding: "8px 16px",
                  },
                }}
              >
                <MenuItem onClick={handleDownloadExcel}>Download Excel</MenuItem>
                <MenuItem onClick={handleDownloadPDF}>Download PDF</MenuItem>
              </Menu>
              <FilterButton
                variant="commonWhite"
                startIcon={<FilterButtonIcon />}
                onClick={handleOpenFilterDrawer}
              >
                Filter
              </FilterButton>
            </StackLayout>
          </StackLayout>
          <CustomTable
            columns={CASES_TABLE_COLUMNS}
            data={activityLogsData?.data?.activityLogs ?? []}
            isLoading={isLoading}
            isError={isError}
            isSuccess={isSuccess}
            isFetching={isFetching}
            isPagination={true}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </CommonCard>
        <CustomDrawer
          isDrawerOpen={isFilterDrawerOpen}
          onClose={handleCloseFilterDrawer}
          title="Filters"
          footer={true}
          isFooterSection={true}
          isCancel={true}
          isOk={true}
          okText="Apply Filters"
          cancelText="Cancel"
          submitHandler={handleApplyFilters}
          cancelBtnHandler={handleCloseFilterDrawer}
          showResetIcon={true}
          onFooterActionSubmit={handleResetFilters}
          footerResetIcon={<RefreshIcon iconColor="#000000" width="20px" height="20px" />}
        >
          <FormProvider methods={filterMethods}>
            <StackLayout spacing={3} customStyles={{ mt: 2 }}>
              <SearchableSelect
                name="country"
                label="Country"
                placeholder="Select Country"
                options={COUNTRY_OPTIONS}
                getOptionLabel={(option: any) => option?.label}
              />
              <StackLayout spacing={0}>
                <CustomLabel label="Date Range" />
                <StackLayout direction="row" spacing={2} customStyles={{ mt: 1 }}>
                  <StackLayout customStyles={{ flex: 1 }}>
                    <RhfDatePicker
                      name="from"
                      label="From"
                      // dateOnly={true}
                      fullWidth
                    />
                  </StackLayout>
                  <StackLayout customStyles={{ flex: 1 }}>
                    <RhfDatePicker
                      name="to"
                      label="To"
                      // dateOnly={true}
                      fullWidth
                    />
                  </StackLayout>
                </StackLayout>
              </StackLayout>
            </StackLayout>
          </FormProvider>
        </CustomDrawer>
      </ItemGridLayout>
    </ContainerGridLayout>
  );
};

export default LogsTab;

