// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import { Menu, MenuItem, } from "@mui/material";
import {
  BoxLayout,
  // Button,
  CommonCard,
  CommonSearch,
  ContainerGridLayout,
  // CustomDrawer,
  // CustomLabel,
  CustomTable,
  CustomTypography,
  // FilterButton,
  // FilterButtonIcon,
  FormProvider,
  ItemGridLayout,
  RefreshIcon,
  RhfDatePicker,
  SearchableSelect,
  StackLayout,
} from "@root/components";
import { paths } from "@root/path";
// import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { AddCaseModal } from "./add-case-modal";
import type { CasesFilterForm } from "./cases.data";
import {
  CASES_TABLE_COLUMNS,
  // CASES_TABLE_DATA,
  // casesData,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
} from "./cases.data";
// import { CasesChart } from "./cases-chart";
// import CustomIconButton from "@root/components/buttons/IconButton";
import { useGetCasesQuery } from "@root/services/app/cases-api/cases-api";

const CaseIdCell = ({ id }: { id: string }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const clientId = searchParams.get("clientId");

  const handleClick = () => {
    const url = clientId
      ? `${paths.clientDetails.caseDetail(id)}&clientId=${clientId}`
      : paths.clientDetails.caseDetail(id);
    router.push(url);
  };

  return (
    <BoxLayout
      component="span"
      onClick={handleClick}
      customStyles={{
        color: "primary.main",
        textDecoration: "underline",
        cursor: "pointer",
        fontWeight: 500,
        "&:hover": {
          color: "primary.dark",
        },
      }}
    >
      {id}
    </BoxLayout>
  );
};

const CasesTab = () => {
  const [searchText, setSearchText] = useState("");
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isAddCaseModalOpen, setIsAddCaseModalOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<CasesFilterForm>({
    status: null,
    type: null,
    dateFrom: null,
    dateTo: null,
  });

  const [page, setPage] = useState(1);
  const limit = 10;
  const offset = (page - 1) * limit;

  const { data, isFetching, isLoading, isError, isSuccess } = useGetCasesQuery({
    params: {
      offset,
      limit,
      ...(searchText ? { search: searchText } : {}),
    }
  });
  console.log(data?.records, "casesData");

  const handleSearch = (value: string) => {
    setSearchText(value ?? "");
    setPage(1);
  };

  const filterMethods = useForm<CasesFilterForm>({
    defaultValues: {
      status: null,
      type: null,
      dateFrom: null,
      dateTo: null,
    },
  });

  const { handleSubmit, reset } = filterMethods;

  // const isMenuOpen = Boolean(menuAnchorEl);

  // const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
  //   event.stopPropagation();
  //   setMenuAnchorEl(event.currentTarget);
  // };

  // const handleMenuClose = () => {
  //   setMenuAnchorEl(null);
  // };

  // const handleDownloadExcel = () => {
  //   handleMenuClose();
  // };

  // const handleDownloadPDF = () => {
  //   handleMenuClose();
  // };

  // const handleOpenFilterDrawer = () => setIsFilterDrawerOpen(true);
  const handleCloseFilterDrawer = () => setIsFilterDrawerOpen(false);

  // const handleApplyFilters = handleSubmit((values) => {
  //   setAppliedFilters({
  //     status: values.status,
  //     type: values.type,
  //     dateFrom: values.dateFrom,
  //     dateTo: values.dateTo,
  //   });
  //   handleCloseFilterDrawer();
  // });

  // const handleResetFilters = () => {
  //   reset({
  //     status: null,
  //     type: null,
  //     dateFrom: null,
  //     dateTo: null,
  //   });
  //   setAppliedFilters({
  //     status: null,
  //     type: null,
  //     dateFrom: null,
  //     dateTo: null,
  //   });
  // };

  // const parseCreationDate = (dateStr: string) => {
  //   const d = new Date(dateStr);
  //   return isNaN(d.getTime()) ? null : d;
  // };

  const tableColumns = useMemo(
    () =>
      CASES_TABLE_COLUMNS.map((col) =>
        col.id === "id"
          ? {
              ...col,
              cell: (info: any) => <CaseIdCell id={info.getValue()} />,
            }
          : col,
      ),
    [],
  );

  // const filteredRows = CASES_TABLE_DATA.filter((row) => {
  //   if (appliedFilters.status) {
  //     const filterStatus = appliedFilters.status.label ?? appliedFilters.status._id;
  //     if (row.status !== filterStatus) return false;
  //   }

  //   if (appliedFilters.type) {
  //     const filterType = appliedFilters.type.label ?? appliedFilters.type._id;
  //     if (row.caseType !== filterType) return false;
  //   }

  //   const rowDate = parseCreationDate(row.createdAt);
  //   if (appliedFilters.dateFrom && rowDate) {
  //     const from = new Date(appliedFilters.dateFrom);
  //     from.setHours(0, 0, 0, 0);
  //     if (rowDate < from) return false;
  //   }
  //   if (appliedFilters.dateTo && rowDate) {
  //     const to = new Date(appliedFilters.dateTo);
  //     to.setHours(23, 59, 59, 999);
  //     if (rowDate > to) return false;
  //   }

  //   if (!searchText) return true;

  //   const query = searchText.toLowerCase();
  //   return (
  //     row.caseId.toLowerCase().includes(query) ||
  //     row.caseType.toLowerCase().includes(query) ||
  //     row.description.toLowerCase().includes(query) ||
  //     row.relatesTo.toLowerCase().includes(query)
  //   );
  // });

  return (
    <ContainerGridLayout spacing={{ xs: 2, sm: 2, md: 2 }}>
      {/* <ItemGridLayout xs={12} md={6} container spacing={3}>
        {casesData.map((item) => (
          <ItemGridLayout xs={12} md={6} key={item.id}>
            <BoxLayout
              component={motion.div}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              customStyles={{
                height: "100%",
              }}
            >
              <CommonCard
                disableScroll
                customStyles={{
                  p: { xs: 2, sm: 2.5 },
                  mt: 0,
                  boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
                  height: "100%",
                  "& > div": {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  },
                }}
              >
                <StackLayout
                  direction="row"
                  alignItems="center"
                  customStyles={{ flex: 1, minHeight: 0 }}
                >
                  <StackLayout
                    direction="row"
                    alignItems="center"
                    customStyles={{ gap: { xs: 1.5, sm: 2 }, width: "100%" }}
                  >
                    <StackLayout
                      direction="row"
                      alignItems="center"
                      justifyContent="center"
                      customStyles={{
                        width: { xs: 50, sm: 60 },
                        height: { xs: 50, sm: 60 },

                        borderRadius: "50%",
                        bgcolor: item.backgroundColor,
                        color: item.color,
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </StackLayout>
                    <StackLayout spacing={0.5} customStyles={{ flex: 1, minWidth: 0 }}>
                      <CustomTypography
                        customStyles={{
                          fontSize: { xs: "1.2rem", md: "1.5rem" },
                          fontWeight: 600,
                          color: "grayscale.400",
                          lineHeight: 1.4,
                        }}
                      >
                        {item.title}
                      </CustomTypography>
                      <CustomTypography
                        customStyles={{
                          fontSize: { xs: "1.375rem", md: "2rem" },
                          fontWeight: 700,
                          color: "grayscale.900",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.count}
                      </CustomTypography>
                    </StackLayout>
                  </StackLayout>
                </StackLayout>
              </CommonCard>
            </BoxLayout>
          </ItemGridLayout>
        ))}
      </ItemGridLayout> */}
      {/* <ItemGridLayout xs={12} md={6}>
        <CasesChart />
      </ItemGridLayout> */}
      <ItemGridLayout xs={12}>
        <StackLayout direction="row" spacing={2} justifyContent="space-between">
          <CustomTypography variant="h6">
            Cases that require attention
          </CustomTypography>
          {/* <Button variant="contained" color="primary" onClick={() => setIsAddCaseModalOpen(true)}>
            Create Case
          </Button> */}
        </StackLayout>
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
              setSearchBy={handleSearch}
            />

            {/* <StackLayout
              direction="row"
              alignItems="center"
              spacing={1}
              customStyles={{ alignSelf: { xs: "stretch", sm: "center" }, justifyContent: "flex-end" }}
            >
              <FilterButton
                variant="commonWhite"
                startIcon={<FilterButtonIcon />}
                onClick={handleOpenFilterDrawer}
              >
                Filter
              </FilterButton>
              <CustomIconButton
                size="medium"
                icon={<MoreVertIcon sx={{ color: "grayscale.600" }} />}
                onClick={handleMenuOpen}
                aria-controls={isMenuOpen ? "cases-download-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={isMenuOpen ? "true" : undefined}
              />

              <Menu
                id="cases-download-menu"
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
            </StackLayout> */}
          </StackLayout>
          <CustomTable
            columns={tableColumns}
            data={data?.records}
            isLoading={isLoading}
            isError={isError}
            isSuccess={isSuccess}
            isFetching={isFetching}
            isPagination={true}
            totalPages={data?.meta?.total ? Math.max(1, Math.ceil(data.meta.total / limit)) : 1}
            currentPage={page}
            onPageChange={setPage}
          />
        </CommonCard>

        <AddCaseModal
          open={isAddCaseModalOpen}
          onClose={() => setIsAddCaseModalOpen(false)}
          onSubmit={() => {
            // TODO: Integrate with API when backend is ready
          }}
        />

        {/* <CustomDrawer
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
                name="status"
                label="Status"
                placeholder="Select Status"
                options={STATUS_OPTIONS}
                getOptionLabel={(option: any) => option?.label}
              />
              <SearchableSelect
                name="type"
                label="Transfer Type"
                placeholder="Select Transfer Type"
                options={TYPE_OPTIONS}
                getOptionLabel={(option: any) => option?.label}
              />
              <StackLayout spacing={0}>
                <CustomLabel label="Date Range" />
                <StackLayout direction="row" spacing={2} customStyles={{ mt: 1 }}>
                  <StackLayout customStyles={{ flex: 1 }}>
                    <RhfDatePicker
                      name="dateFrom"
                      label="From"
                      dateOnly={true}
                      fullWidth
                    />
                  </StackLayout>
                  <StackLayout customStyles={{ flex: 1 }}>
                    <RhfDatePicker
                      name="dateTo"
                      label="To"
                      dateOnly={true}
                      fullWidth
                    />
                  </StackLayout>
                </StackLayout>
              </StackLayout>
            </StackLayout>
          </FormProvider>
        </CustomDrawer> */}
      </ItemGridLayout>
    </ContainerGridLayout>
  );
};

export default CasesTab;
