import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  BoxLayout,
  Button,
  CommonCard,
  CommonSearch,
  ContainerGridLayout,
  CustomDrawer,
  CustomTable,
  CustomTypography,
  DropdownButton,
  FilterButton,
  FilterButtonIcon,
  FormProvider,
  ItemGridLayout,
  RefreshIcon,
  RhfDatePicker,
  SearchableSelect,
  SearchableSelectAsync,
  StackLayout,
} from "@root/components";
import { motion } from "framer-motion";
import { useLazyGetUsersQuery } from "@root/services/app/settings/users/users-api";
import { useLazyGetCompaniesOnboardingQuery } from "@root/services/app/onboarding-api";
import { useLazyDownloadCasesQuery } from "@root/services/app/cases-api/cases-api";
import { downloadFile } from "@root/utils";
import { EXPORT_FILE_TYPE, EXPORT_TYPE } from "@root/utils/constants";
import { AddCaseModal } from "./add-case-modal";
import { CasesChart } from "./cases-chart";
import {
  CasesTableColumns,
  DOWNLOAD_OPTIONS,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
} from "./cases.data";
import { useCasesTab } from "./use-cases-tab";
import { useSelector } from "@root/store";
import { UserRoles } from "@root/enums/user-roles.enum";
import { useState } from "react";
import type { CaseRow } from "./cases.data";
import { CaseQuickViewModal } from "./case-quick-view-modal";

const ASSIGNED_TO_PARAMS = { applicationType: "ADMIN_APP" } as const;

const CasesTab = () => {
  const { user } = useSelector((state: any) => state.auth);
  const userRole = user?.role?.slug ? user?.role?.slug : "";
  const [lazyGetUsersTrigger, lazyGetUsersResult] = useLazyGetUsersQuery();
  const [lazyCompaniesTrigger, lazyCompaniesResult] =
    useLazyGetCompaniesOnboardingQuery();
  const [downloadCases] = useLazyDownloadCasesQuery();

  const companiesApiQuery: any = [
    (args: any) => {
      const search = args?.params?.search;
      if (!search) {
        return lazyCompaniesTrigger({});
      }
      return lazyCompaniesTrigger({ search });
    },
    lazyCompaniesResult,
  ];
  const {
    cardsData,
    monthlyGraph,
    isStatisticsLoading,
    setSearchText,
    isFilterDrawerOpen,
    handleOpenFilterDrawer,
    handleCloseFilterDrawer,
    isAddCaseModalOpen,
    setIsAddCaseModalOpen,
    filterMethods,
    handleApplyFilters,
    handleResetFilters,
    tableRows,
    isCasesLoading,
    currentPage,
    totalPages,
    handlePageChange,
    casesQueryParams,
  } = useCasesTab();

  const [quickViewCase, setQuickViewCase] = useState<CaseRow | null>(null);

  const handleOpenQuickView = (row: CaseRow) => {
    setQuickViewCase(row);
  };

  const handleCloseQuickView = () => {
    setQuickViewCase(null);
  };

  const handleDownload = async (
    format: "excel" | "pdf",
    closeMenu: () => void,
  ) => {
    try {
      closeMenu();

      const rest = { ...(casesQueryParams || {}) };
      delete (rest as any).limit;
      delete (rest as any).offset;
      const blob = await downloadCases({ ...rest, format }).unwrap();

      const fileExtension = format === "excel" ? "xlsx" : "pdf";
      const fileName = `cases-${new Date().getTime()}.${fileExtension}`;
      const mimeType =
        format === "excel"
          ? EXPORT_FILE_TYPE[EXPORT_TYPE.XLS]
          : EXPORT_FILE_TYPE[EXPORT_TYPE.PDF];

      downloadFile(blob, fileName, mimeType);
    } catch {}
  };

  return (
    <ContainerGridLayout spacing={{ xs: 2, sm: 2, md: 2 }}>
      {userRole === UserRoles.SUPER_ADMIN && (
        <>
          <ItemGridLayout xs={12} md={6} container spacing={3}>
            {cardsData.map((item) => (
              <ItemGridLayout xs={12} sm={6} md={6} key={item.id}>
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
                        customStyles={{
                          gap: { xs: 1.5, sm: 2 },
                          width: "100%",
                        }}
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
                            flexShrink: 0,
                          }}
                        >
                          {item.icon}
                        </StackLayout>
                        <StackLayout
                          spacing={0.5}
                          customStyles={{ flex: 1, minWidth: 0 }}
                        >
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
          </ItemGridLayout>
          <ItemGridLayout xs={12} md={6}>
            <CasesChart
              monthlyGraph={monthlyGraph}
              isLoading={isStatisticsLoading}
            />
          </ItemGridLayout>
        </>
      )}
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
              setSearchBy={(value: string) => setSearchText(value ?? "")}
            />

            <StackLayout
              direction="row"
              alignItems="center"
              spacing={1}
              customStyles={{
                alignSelf: { xs: "stretch", sm: "center" },
                justifyContent: "flex-end",
              }}
            >
              {userRole === UserRoles.SUPER_ADMIN && (
                <DropdownButton
                  dropdownOptions={DOWNLOAD_OPTIONS.map((opt: any) => ({
                    ...opt,
                    handleClick: (closeMenu: () => void) =>
                      handleDownload(
                        opt.id === "excel" ? "excel" : "pdf",
                        closeMenu,
                      ),
                  }))}
                  btnVariant="outlined"
                  endIcon={<KeyboardArrowDownIcon />}
                  dropdownName="Download"
                  size="small"
                />
              )}

              <FilterButton
                variant="commonWhite"
                startIcon={<FilterButtonIcon />}
                onClick={handleOpenFilterDrawer}
              >
                Filter
              </FilterButton>

              <Button
                variant="contained"
                color="primary"
                onClick={() => setIsAddCaseModalOpen(true)}
              >
                Create Case
              </Button>
            </StackLayout>
          </StackLayout>
          <CustomTable
            columns={CasesTableColumns({
              userRole,
              onViewCase: handleOpenQuickView,
            })}
            data={tableRows}
            isLoading={isCasesLoading}
            isError={false}
            isSuccess={!isCasesLoading}
            isFetching={false}
            isPagination={true}
            paginationLimit={4}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </CommonCard>

        <AddCaseModal
          open={isAddCaseModalOpen}
          onClose={() => setIsAddCaseModalOpen(false)}
          userRole={userRole}
        />

        {userRole !== UserRoles.SUPER_ADMIN && (
          <CaseQuickViewModal
            open={Boolean(quickViewCase)}
            caseId={quickViewCase?.id ?? null}
            onClose={handleCloseQuickView}
          />
        )}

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
          footerResetIcon={
            <RefreshIcon iconColor="#000000" width="20px" height="20px" />
          }
        >
          <FormProvider methods={filterMethods}>
            <ContainerGridLayout spacing={2}>
              <ItemGridLayout xs={12}>
                <SearchableSelect
                  name="status"
                  label="Status"
                  placeholder="Select Status"
                  options={STATUS_OPTIONS}
                  getOptionLabel={(option: any) => option?.label}
                />
              </ItemGridLayout>

              <ItemGridLayout xs={12}>
                <SearchableSelect
                  name="type"
                  label="Type"
                  placeholder="Select"
                  options={
                    userRole === UserRoles.SUPER_ADMIN
                      ? TYPE_OPTIONS
                      : [
                          { _id: "Profile", label: "Profile" },
                          { _id: "Transaction", label: "Transaction" },
                        ]
                  }
                  getOptionLabel={(option: any) => option?.label}
                />
              </ItemGridLayout>
              <ItemGridLayout xs={12}>
                <RhfDatePicker
                  name="dateCreated"
                  label="Date Created"
                  fullWidth
                />
              </ItemGridLayout>
              {userRole === UserRoles.SUPER_ADMIN && (
                <>
                  <ItemGridLayout xs={12} sm={6}>
                    <SearchableSelectAsync
                      name="relatedTo"
                      label="Related To"
                      placeholder="Select"
                      apiQuery={companiesApiQuery}
                      getOptionLabel={(option: any) =>
                        option?.name ||
                        option?.businessName ||
                        option?.companyName ||
                        option?.id ||
                        ""
                      }
                      isOptionEqualToValue={(option: any, value: any) =>
                        option?.id === value?.id
                      }
                      noOptionsText="No companies found"
                    />
                  </ItemGridLayout>
                  <ItemGridLayout xs={12} sm={6}>
                    <SearchableSelectAsync
                      name="assignedTo"
                      label="Assigned To"
                      placeholder="Select"
                      apiQuery={[lazyGetUsersTrigger, lazyGetUsersResult]}
                      externalParams={ASSIGNED_TO_PARAMS}
                      getOptionLabel={(option: any) =>
                        [option?.firstName, option?.lastName]
                          .filter(Boolean)
                          .join(" ") ||
                        option?.email ||
                        ""
                      }
                      isOptionEqualToValue={(option: any, value: any) =>
                        option?.id === value?.id
                      }
                      noOptionsText="No users found"
                    />
                  </ItemGridLayout>
                  <ItemGridLayout xs={6}>
                    <RhfDatePicker
                      name="followUp"
                      label="Follow Up"
                      fullWidth
                    />
                  </ItemGridLayout>
                  <ItemGridLayout xs={6}>
                    <RhfDatePicker
                      name="lastUpdate"
                      label="last Update"
                      fullWidth
                    />
                  </ItemGridLayout>
                </>
              )}
            </ContainerGridLayout>
          </FormProvider>
        </CustomDrawer>
      </ItemGridLayout>
    </ContainerGridLayout>
  );
};

export default CasesTab;
