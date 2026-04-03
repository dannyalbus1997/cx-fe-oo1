"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import CheckIcon from "@mui/icons-material/Check";
import {
  BoxLayout,
  Button,
  CommonCard,
  CommonSearch,
  ContainerGridLayout,
  CustomDrawer,
  CustomLabel,
  CustomTable,
  CustomTypography,
  DropdownButton,
  FormProvider,
  ItemGridLayout,
  RHFTextField,
  RhfCheckbox,
  SearchableSelect,
  StackLayout,
  SwitchField,
} from "@root/components";
import {
  FilterButtonIcon,
  KeyboardArrowLeftRoundIcon,
  KeyboardArrowRightRoundIcon,
  RestoreIcon,
} from "@root/components/icons";
import { RhfDatePicker } from "@root/components/rhf";
import { EUR, GBP } from "@root/images";
import type { ServiceProvider } from "@root/services/app/service-provider/service-provider-api";
import { useLazyGetServiceProviderListQuery } from "@root/services/app/service-provider/service-provider-api";
import Image from "next/image";
import React, { useEffect, useMemo, useRef } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { useLazyGetCountriesDropdownQuery } from "@root/services/app/common/global-dropdowns";
import {
  ACCOUNT_OPTIONS,
  CURRENCY_OPTIONS,
  DOWNLOAD_MENU_SX_PROPS,
  EUROPEAN_COUNTRY_ALPHA2,
  TRANSACTION_COLUMNS,
  TRANSACTION_STATUS_FILTER_OPTIONS,
  TRANSFER_METHOD_OPTIONS,
  TRANSACTIONS_PAGE_SIZE,
} from "./create-account.data";
import DetailsTab from "./detail/details";
import { useCreateAccount } from "./use-create-account";

interface CreateAccountProps {
  onAccountCreated?: () => void;
  onCancel?: () => void;
  onShowForm?: () => void;
  showForm?: boolean;
  openPaydAccounts?: any[];
  clearJunctionAccounts?: any[];
  fiatRepublicAccounts?: any[];
}

const createAccountValidationSchema = Yup.object().shape({
  serviceProvider: Yup.object()
    .nullable()
    .required("Service Provider is required"),
  currency: Yup.object().nullable().required("Currency is required"),
  ibanCountry: Yup.object()
    .nullable()
    .when("currency", {
      is: (currency: { label?: string } | null) => currency?.label === "EUR",
      then: (schema) => schema.required("Country is required"),
      otherwise: (schema) => schema.nullable(),
    }),
  accountStatus: Yup.boolean().required(),
  allowWithdrawals: Yup.boolean().required(),
  allowDeposits: Yup.boolean().required(),
});

function CreateAccount({
  onAccountCreated,
  onCancel,
  onShowForm,
  showForm: initialShowForm = false,
  openPaydAccounts = [],
  clearJunctionAccounts = [],
  fiatRepublicAccounts = [],
}: CreateAccountProps = {}) {
  const createAccountMethods = useForm({
    resolver: yupResolver(createAccountValidationSchema) as any,
    defaultValues: {
      serviceProvider: null,
      currency: null,
      ibanCountry: null,
      accountStatus: true,
      allowWithdrawals: false,
      allowDeposits: false,
    },
    mode: "onChange",
  });

  const closeAccountMethods = useForm({
    defaultValues: {
      serviceProvider: null,
      account: null,
      reason: "",
    },
  });

  const filterMethods = useForm({
    defaultValues: {
      status: null,
      transferType: null,
      dateFrom: null,
      dateTo: null,
    },
  });

  const {
    showForm,
    formType,
    selectedAccount,
    selectedTab,
    isFilterDrawerOpen,
    selectedAccountId,
    setSelectedAccount,
    setSelectedAccountId,
    setSelectedTab,
    setIsFilterDrawerOpen,
    handleCreateAccountClick,
    handleCloseAccountClick,
    handleCancel,
    onCreateSubmit,
    onCloseSubmit,
    isCreating,
    setTransactionSearchWithRef,
    filterResetKey,
    onApplyFilters,
    onResetFilters,
    handleSearchApplyFromValue,
    transactionTableData,
    isTransactionsLoading,
    isTransactionsError,
    isTransactionsSuccess,
    isTransactionsFetching,
    downloadOptions,
    currentPage,
    totalPages,
    handlePageChange,
  } = useCreateAccount({
    initialShowForm,
    onAccountCreated,
    onCancel,
    onShowForm,
    createAccountMethods,
    closeAccountMethods,
    filterMethods,
  });

  const [
    getServiceProviders,
    { data: serviceProvidersResp, isFetching: isServiceProvidersLoading },
  ] = useLazyGetServiceProviderListQuery();

  const [
    getCountries,
    { data: countriesData, isFetching: isCountriesLoading },
  ] = useLazyGetCountriesDropdownQuery();
  const countryOptions = useMemo(
    () =>
      (countriesData ?? []).filter((c: { alpha2?: string }) =>
        c?.alpha2 ? EUROPEAN_COUNTRY_ALPHA2.includes(c.alpha2 as any) : false,
      ),
    [countriesData],
  );

  const selectedServiceProvider = createAccountMethods.watch(
    "serviceProvider",
  ) as ServiceProvider | null;
  const selectedCurrency = createAccountMethods.watch("currency") as {
    _id?: string;
    label?: string;
  } | null;
  const isEurSelected = selectedCurrency?.label === "EUR";

  const hasClearJunctionAccounts = clearJunctionAccounts.length > 0;
  const hasOpenPaydAccounts = openPaydAccounts.length > 0;
  const hasFiatRepublicAccounts = fiatRepublicAccounts.length > 0;

  useEffect(() => {
    const tabHasAccounts = (tab: typeof selectedTab) => {
      if (tab === "Clear Junction") return hasClearJunctionAccounts;
      if (tab === "Openpayd") return hasOpenPaydAccounts;
      if (tab === "Fiat Republic") return hasFiatRepublicAccounts;
      return false;
    };

    const availableTabs: typeof selectedTab[] = [];
    if (hasClearJunctionAccounts) availableTabs.push("Clear Junction");
    if (hasOpenPaydAccounts) availableTabs.push("Openpayd");
    if (hasFiatRepublicAccounts) availableTabs.push("Fiat Republic");

    if (!availableTabs.length) return;
    if (!tabHasAccounts(selectedTab)) {
      setSelectedTab(availableTabs[0]);
    }
  }, [
    hasClearJunctionAccounts,
    hasOpenPaydAccounts,
    hasFiatRepublicAccounts,
    selectedTab,
    setSelectedTab,
  ]);

  const activeAccounts = useMemo(
    () =>
      selectedTab === "Openpayd"
        ? openPaydAccounts
        : selectedTab === "Clear Junction"
          ? clearJunctionAccounts
          : fiatRepublicAccounts,
    [selectedTab, openPaydAccounts, clearJunctionAccounts, fiatRepublicAccounts],
  );

  const cardsContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollCards = (direction: "left" | "right") => {
    const container = cardsContainerRef.current;
    if (!container) return;
    const scrollAmount = container.clientWidth;
    const delta = direction === "left" ? -scrollAmount : scrollAmount;
    container.scrollBy({ left: delta, behavior: "smooth" });
  };

  useEffect(() => {
    if (!showForm && activeAccounts.length > 0) {
      const hasSelected = activeAccounts.some(
        (acc) => acc.id === selectedAccountId,
      );
      if (!hasSelected) {
        const first = activeAccounts[0];
        const firstCurrency = first.actualBalanceCurrencyCode as "EUR" | "GBP";
        setSelectedAccount(firstCurrency);
        setSelectedAccountId(first.id);
      }
    }
  }, [
    showForm,
    activeAccounts,
    selectedAccountId,
    setSelectedAccount,
    setSelectedAccountId,
  ]);

  return (
    <BoxLayout
      customStyles={{
        marginTop: "0px",
      }}
    >
      {!showForm &&
        (hasClearJunctionAccounts || hasOpenPaydAccounts || hasFiatRepublicAccounts) && (
        <BoxLayout
          customStyles={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            mb: 3,
            gap: { xs: 2, sm: 1 },
            mt: 1,
            pl: { xs: 1, sm: 0 },
            pr: { xs: 1, sm: 0 },
          }}
        >
          <CustomTypography
            variant="xlBold"
            customStyles={{
              color: "grayscale.900",
              opacity: 1,
              pl: { xs: 0, sm: 1.5 },
              fontSize: { xs: "1.4rem", sm: "2rem", md: "2rem" },
            }}
          >
            FastRemit Ltd
          </CustomTypography>

          <StackLayout
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            customStyles={{ width: { xs: "100%", sm: "auto" } }}
          >
            <Button
              variant="outlined"
              size="medium"
              capitalize
              onClick={handleCloseAccountClick}
              sx={{
                borderRadius: "10px",
                "&:hover": {
                  bgcolor: "common.white",
                  borderColor: "#070C0A",
                },
              }}
            >
              Close account
            </Button>
            <Button
              variant="contained"
              size="medium"
              capitalize
              onClick={handleCreateAccountClick}
              sx={{
                borderRadius: "10px",
                "&:hover": {
                  bgcolor: "#070C0A",
                },
              }}
            >
              Create Account
            </Button>
          </StackLayout>
        </BoxLayout>
      )}

      {!showForm && (
        <BoxLayout
          customStyles={{
            display: "flex",
            gap: { xs: 1, sm: "10px" },
            pl: { xs: 1, sm: 1.5 },
            mb: 2,
            mt: { xs: 1, sm: -1 },
            flexWrap: { xs: "wrap", sm: "nowrap" },
            overflowX: { xs: "auto", sm: "visible" },
          }}
        >
          {hasClearJunctionAccounts && (
            <BoxLayout
              onClick={() => setSelectedTab("Clear Junction")}
              customStyles={{
                width: { xs: "auto", sm: "126px" },
                minWidth: { xs: "100px", sm: "126px" },
                height: "36px",
                paddingTop: "8px",
                paddingRight: { xs: "12px", sm: "16px" },
                paddingBottom: "8px",
                paddingLeft: { xs: "12px", sm: "16px" },
                borderBottom: "2px solid",
                borderBottomColor:
                  selectedTab === "Clear Junction"
                    ? "grayscale.900"
                    : "grayscale.300",
                cursor: "pointer",
                opacity: 1,
                transform: "rotate(0deg)",
                transition: "border-color 0.2s ease, color 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
              }}
            >
              <CustomTypography
                customStyles={{
                  fontSize: "14px",
                  fontWeight: selectedTab === "Clear Junction" ? 700 : 400,
                  color:
                    selectedTab === "Clear Junction"
                      ? "grayscale.900"
                      : "grayscale.500",
                  lineHeight: "20px",
                  whiteSpace: "nowrap",
                }}
              >
                Clear Junction
              </CustomTypography>
            </BoxLayout>
          )}

          {hasOpenPaydAccounts && (
            <BoxLayout
              onClick={() => setSelectedTab("Openpayd")}
              customStyles={{
                width: { xs: "auto", sm: "126px" },
                minWidth: { xs: "100px", sm: "126px" },
                height: "36px",
                paddingTop: "8px",
                paddingRight: { xs: "12px", sm: "16px" },
                paddingBottom: "8px",
                paddingLeft: { xs: "12px", sm: "16px" },
                borderBottom: "2px solid",
                borderBottomColor:
                  selectedTab === "Openpayd"
                    ? "grayscale.900"
                    : "grayscale.300",
                cursor: "pointer",
                opacity: 1,
                transform: "rotate(0deg)",
                transition: "border-color 0.2s ease, color 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
              }}
            >
              <CustomTypography
                customStyles={{
                  fontSize: "14px",
                  fontWeight: selectedTab === "Openpayd" ? 700 : 400,
                  color:
                    selectedTab === "Openpayd"
                      ? "grayscale.900"
                      : "grayscale.500",
                  lineHeight: "20px",
                  whiteSpace: "nowrap",
                }}
              >
                Openpayd
              </CustomTypography>
            </BoxLayout>
          )}

          {hasFiatRepublicAccounts && (
            <BoxLayout
              onClick={() => setSelectedTab("Fiat Republic")}
              customStyles={{
                width: { xs: "auto", sm: "126px" },
                minWidth: { xs: "100px", sm: "126px" },
                height: "36px",
                paddingTop: "8px",
                paddingRight: { xs: "12px", sm: "16px" },
                paddingBottom: "8px",
                paddingLeft: { xs: "12px", sm: "16px" },
                borderBottom: "2px solid",
                borderBottomColor:
                  selectedTab === "Fiat Republic"
                    ? "grayscale.900"
                    : "grayscale.300",
                cursor: "pointer",
                opacity: 1,
                transform: "rotate(0deg)",
                transition: "border-color 0.2s ease, color 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
              }}
            >
              <CustomTypography
                customStyles={{
                  fontSize: "14px",
                  fontWeight: selectedTab === "Fiat Republic" ? 700 : 400,
                  color:
                    selectedTab === "Fiat Republic"
                      ? "grayscale.900"
                      : "grayscale.500",
                  lineHeight: "20px",
                  whiteSpace: "nowrap",
                }}
              >
                Fiat Republic
              </CustomTypography>
            </BoxLayout>
          )}
        </BoxLayout>
      )}

      {!showForm && activeAccounts.length > 0 && (
        <BoxLayout
          customStyles={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            mt: { xs: 2, sm: 2.5 },
            pl: { xs: 1, sm: 2.5 },
            pr: { xs: 1, sm: 0 },
          }}
        >
          {activeAccounts.length > 4 && (
            <Button
              variant="outlined"
              size="small"
              onClick={() => scrollCards("left")}
              sx={{
                minWidth: 32,
                width: 32,
                height: 32,
                borderRadius: "999px",
                p: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderColor: "grayscale.300",
              }}
            >
              <KeyboardArrowLeftRoundIcon width="20px" height="20px" />
            </Button>
          )}

          <BoxLayout
            ref={cardsContainerRef}
            customStyles={{
              display: "flex",
              flexDirection: "row",
              gap: 2,
              flexWrap: "nowrap",
              overflowX: "auto",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": {
                display: "none",
              },
              flex: 1,
            }}
          >
            {activeAccounts.map((account) => {
              const currencyCode =
                account.actualBalanceCurrencyCode ||
                account.availableBalanceCurrencyCode ||
                "EUR";
              const isEur = currencyCode === "EUR";
              const isGbp = currencyCode === "GBP";
              const symbol = isEur ? "€" : isGbp ? "£" : "";
              const flagSrc = isEur ? EUR.src : GBP.src;
              const isSelected = selectedAccountId === account.id;

              return (
                <BoxLayout
                  key={account.id}
                  onClick={() => {
                    setSelectedAccount(
                      (isEur ? "EUR" : "GBP") as "EUR" | "GBP",
                    );
                    setSelectedAccountId(account.id);
                  }}
                  customStyles={{
                    width: { xs: "80%", sm: "25%" },
                    minWidth: { xs: "260px", sm: "240px" },
                    height: { xs: "auto", sm: "108px" },
                    minHeight: { xs: "108px", sm: "108px" },
                    borderRadius: "12px",
                    border: "1px solid",
                    borderColor: isSelected ? "#7C3AED" : "grayscale.300",
                    padding: { xs: "12px", sm: "16px" },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative",
                    bgcolor: "common.white",
                    opacity: 1,
                    cursor: "pointer",
                    transition: "border-color 0.2s ease",
                    "&:hover": {
                      borderColor: isSelected ? "#7C3AED" : "grayscale.400",
                    },
                  }}
                >
                  <BoxLayout
                    customStyles={{
                      position: "absolute",
                      top: "16px",
                      left: "16px",
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={flagSrc}
                      alt={`${currencyCode} Flag`}
                      width={32}
                      height={32}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "50%",
                      }}
                    />
                  </BoxLayout>

                  {isSelected && (
                    <BoxLayout
                      customStyles={{
                        position: "absolute",
                        top: "16px",
                        right: "16px",
                        width: "20px",
                        height: "20px",
                        borderRadius: "50%",
                        bgcolor: "#7C3AED",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <CheckIcon
                        sx={{
                          fontSize: "12px",
                          color: "common.white",
                        }}
                      />
                    </BoxLayout>
                  )}

                  <CustomTypography
                    customStyles={{
                      position: "absolute",
                      top: "56px",
                      left: "16px",
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "grayscale.900",
                      lineHeight: 1.2,
                    }}
                  >
                    {currencyCode}
                  </CustomTypography>

                  <CustomTypography
                    customStyles={{
                      position: "absolute",
                      top: "80px",
                      left: "16px",
                      fontSize: "14px",
                      fontWeight: 400,
                      color: "grayscale.500",
                      lineHeight: 1.2,
                    }}
                  >
                    {account.bankAccountNumber || "N/A"}
                  </CustomTypography>

                  <CustomTypography
                    customStyles={{
                      position: "absolute",
                      bottom: "16px",
                      right: "16px",
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "grayscale.900",
                      lineHeight: 1.2,
                    }}
                  >
                    {symbol} {account.availableBalanceValue ?? "0.00"}
                  </CustomTypography>
                </BoxLayout>
              );
            })}
          </BoxLayout>

          {activeAccounts.length > 4 && (
            <Button
              variant="outlined"
              size="small"
              onClick={() => scrollCards("right")}
              sx={{
                minWidth: 32,
                width: 32,
                height: 32,
                borderRadius: "999px",
                p: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderColor: "grayscale.300",
              }}
            >
              <KeyboardArrowRightRoundIcon width="20px" height="20px" />
            </Button>
          )}
        </BoxLayout>
      )}

      {!showForm && selectedAccount && selectedAccountId && (
        <BoxLayout
          customStyles={{
            mt: 3,
            pl: { xs: 1, sm: 2.5 },
            pr: { xs: 1, sm: 2.5 },
          }}
        >
          <CustomTypography
            component="div"
            variant="xlBold"
            customStyles={{
              color: "grayscale.900",
              fontSize: { xs: "1.6rem", sm: "2rem", md: "2.4rem" },
              mb: 2,
            }}
          >
            <DetailsTab
              currency={selectedAccount}
              accountId={selectedAccountId}
            />
          </CustomTypography>
        </BoxLayout>
      )}

      {!showForm && (
        <BoxLayout
          customStyles={{
            mt: 4,
            pl: 2.5,
            pr: 2.5,
          }}
        >
          <CommonCard
            customStyles={{
              width: "100%",
              bgcolor: "common.white",
              borderRadius: "25px",
              p: 3,
              boxShadow: "none",
              border: "1px solid",
              borderColor: "grayscale.200",
              mt: 0,
            }}
          >
            <BoxLayout
              customStyles={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: "space-between",
                alignItems: { xs: "stretch", sm: "center" },
                mb: 2,
                gap: 2,
              }}
            >
              <CommonSearch
                key={`transaction-search-${filterResetKey}`}
                label="Search..."
                placeholder="Search..."
                startAdornment
                setSearchBy={setTransactionSearchWithRef}
                minWidth={240}
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleSearchApplyFromValue(
                      (e.target as HTMLInputElement)?.value ?? "",
                    );
                  }
                }}
                sx={{
                  width: { xs: "100%", sm: "auto" },
                }}
              />

              <StackLayout
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                customStyles={{ width: { xs: "100%", sm: "auto" } }}
              >
                <BoxLayout
                  customStyles={{
                    display: "inline-block",
                    width: { xs: "100%", sm: "auto" },
                    "& button.MuiButton-root": {
                      height: "40px !important",
                      padding: {
                        xs: "6px 12px !important",
                        sm: "8px 16px !important",
                      },
                      minHeight: "40px !important",
                      width: { xs: "100%", sm: "auto" },
                      borderRadius: "6px",
                      borderColor: "grayscale.300",
                      color: "grayscale.900",
                      textTransform: "none",
                    },
                  }}
                >
                  <DropdownButton
                    dropdownName="Download"
                    dropdownOptions={downloadOptions}
                    btnVariant="outlined"
                    hasEndIcon={true}
                    menuSxProps={DOWNLOAD_MENU_SX_PROPS}
                    size="medium"
                  />
                </BoxLayout>
                <Button
                  variant="outlined"
                  size="medium"
                  startIcon={<FilterButtonIcon />}
                  onClick={() => setIsFilterDrawerOpen(true)}
                  fullWidth={false}
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    height: "40px",
                    px: { xs: 1.5, sm: 2 },
                    borderRadius: "6px",
                    borderColor: "grayscale.300",
                    color: "grayscale.900",
                    textTransform: "none",
                  }}
                >
                  Filter
                </Button>
              </StackLayout>
            </BoxLayout>
            <BoxLayout
              customStyles={{
                width: "100%",
                overflowX: "auto",
                "&::-webkit-scrollbar": {
                  height: "8px",
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "grayscale.400",
                  borderRadius: "4px",
                },
              }}
            >
              <CustomTable
                tableContainerSX={{
                  width: "100%",
                  overflowX: "auto",
                  "& table": {
                    minWidth: { xs: "800px", sm: "1000px", md: "1200px" },
                  },
                }}
                columns={TRANSACTION_COLUMNS}
                data={transactionTableData}
                isLoading={isTransactionsLoading}
                isError={isTransactionsError}
                isSuccess={isTransactionsSuccess}
                isFetching={isTransactionsFetching}
                isPagination={true}
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                paginationLimit={TRANSACTIONS_PAGE_SIZE}
                onRowClick={(rowData: any) => {
                  void rowData;
                }}
              />
            </BoxLayout>
          </CommonCard>
        </BoxLayout>
      )}

      {showForm && formType === "create" && (
        <>
          <CustomTypography
            variant="xlBold"
            customStyles={{
              color: "grayscale.900",
              mb: 2,
              mt: 2,
              pl: { xs: 1, sm: 1.5 },
              pr: { xs: 1, sm: 0 },
              fontSize: { xs: "1.6rem", sm: "2rem", md: "2.4rem" },
            }}
          >
            Create New Account
          </CustomTypography>

          <CommonCard
            customStyles={{
              width: "100%",
              p: 3,
            }}
          >
            <FormProvider
              methods={createAccountMethods}
              onSubmit={createAccountMethods.handleSubmit(onCreateSubmit)}
            >
              <BoxLayout
                customStyles={{
                  maxWidth: "50%",
                  width: "100%",
                }}
              >
                <ContainerGridLayout spacing={3}>
                  <ItemGridLayout xs={12}>
                    <SearchableSelect
                      name="serviceProvider"
                      label="Service Provider"
                      placeholder="Select Service Provider"
                      options={serviceProvidersResp?.data ?? []}
                      getOptionLabel={(option: ServiceProvider) =>
                        option?.name ?? ""
                      }
                      isOptionEqualToValue={(
                        option: ServiceProvider,
                        value: ServiceProvider,
                      ) => option?.id === value?.id}
                      onOpen={() => getServiceProviders()}
                      loading={isServiceProvidersLoading}
                      onChangeHandler={(_, newValue, onChange) => {
                        onChange(newValue);
                        createAccountMethods.setValue("ibanCountry", null);
                      }}
                      required
                    />
                  </ItemGridLayout>

                  <ItemGridLayout xs={12}>
                    <SearchableSelect
                      name="currency"
                      label="Currency"
                      placeholder="Select Currency"
                      options={CURRENCY_OPTIONS}
                      getOptionLabel={(option: any) => option?.label}
                      onChangeHandler={(_, newValue, onChange) => {
                        onChange(newValue);
                        createAccountMethods.setValue("ibanCountry", null);
                      }}
                      required
                    />
                  </ItemGridLayout>

                  {isEurSelected && (
                    <ItemGridLayout xs={12}>
                      <SearchableSelect
                        name="ibanCountry"
                        label="Country"
                        placeholder="Select Country"
                        options={countryOptions}
                        getOptionLabel={(option: any) =>
                          option?.label ?? option?.name ?? ""
                        }
                        isOptionEqualToValue={(option: any, value: any) =>
                          option?.alpha2 === value?.alpha2
                        }
                        onOpen={() => getCountries({})}
                        loading={isCountriesLoading}
                        disabled={!selectedServiceProvider}
                        required
                      />
                    </ItemGridLayout>
                  )}
                </ContainerGridLayout>
              </BoxLayout>

              <BoxLayout
                customStyles={{
                  maxWidth: "50%",
                  width: "100%",
                  mt: 3,
                }}
              >
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <SwitchField
                    checked={createAccountMethods.watch("accountStatus")}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                      createAccountMethods.setValue(
                        "accountStatus",
                        event.target.checked,
                      );
                    }}
                    label="Account Status"
                    labelPlacement="end"
                  />
                </BoxLayout>

                <BoxLayout
                  customStyles={{
                    pl: 4,
                    display: "flex",
                    flexDirection: "row",
                    gap: 3,
                  }}
                >
                  <BoxLayout
                    customStyles={{
                      "& .MuiCheckbox-root": {
                        color: "grayscale.300",
                        "&.Mui-checked": {
                          color: "#3730A3",
                        },
                      },
                    }}
                  >
                    <RhfCheckbox
                      name="allowWithdrawals"
                      label="Allow withdrawals"
                    />
                  </BoxLayout>
                  <BoxLayout
                    customStyles={{
                      "& .MuiCheckbox-root": {
                        color: "grayscale.300",
                        "&.Mui-checked": {
                          color: "#3730A3",
                        },
                      },
                    }}
                  >
                    <RhfCheckbox name="allowDeposits" label="Allow deposits" />
                  </BoxLayout>
                </BoxLayout>
              </BoxLayout>

              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 2,
                  mt: 4,
                }}
              >
                <Button
                  variant="outlined"
                  size="large"
                  onClick={handleCancel}
                  sx={{
                    height: "40px",
                    px: 1.5,
                    py: 1,
                    borderRadius: "10px",
                    bgcolor: "common.white",
                    color: "grayscale.600",
                    borderColor: "grayscale.300",
                    "&:hover": {
                      bgcolor: "common.white",
                      borderColor: "grayscale.400",
                    },
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  size="medium"
                  capitalize
                  disabled={isCreating}
                >
                  {isCreating ? "Creating..." : "Create Account"}
                </Button>
              </BoxLayout>
            </FormProvider>
          </CommonCard>
        </>
      )}

      {showForm && formType === "close" && (
        <>
          <CustomTypography
            variant="xlBold"
            customStyles={{
              color: "grayscale.900",
              mb: 2,
              mt: 2,
              pl: { xs: 1, sm: 1.5 },
              pr: { xs: 1, sm: 0 },
              fontSize: { xs: "1.6rem", sm: "2rem", md: "2.4rem" },
            }}
          >
            Close Account
          </CustomTypography>

          <CommonCard
            customStyles={{
              width: "100%",
              p: 3,
            }}
          >
            <FormProvider
              methods={closeAccountMethods}
              onSubmit={closeAccountMethods.handleSubmit(onCloseSubmit)}
            >
              <BoxLayout
                customStyles={{
                  maxWidth: "50%",
                  width: "100%",
                }}
              >
                <ContainerGridLayout spacing={3}>
                  <ItemGridLayout xs={12}>
                    <SearchableSelect
                      name="serviceProvider"
                      label="Service Provider"
                      placeholder="Select Service Provider"
                      options={serviceProvidersResp?.data ?? []}
                      getOptionLabel={(option: ServiceProvider) =>
                        option?.name ?? ""
                      }
                      isOptionEqualToValue={(
                        option: ServiceProvider,
                        value: ServiceProvider,
                      ) => option?.id === value?.id}
                      onOpen={() => getServiceProviders()}
                      loading={isServiceProvidersLoading}
                    />
                  </ItemGridLayout>

                  <ItemGridLayout xs={12}>
                    <SearchableSelect
                      name="account"
                      label="Account"
                      placeholder="Select Account"
                      options={ACCOUNT_OPTIONS}
                      getOptionLabel={(option: any) => option?.label}
                    />
                  </ItemGridLayout>

                  <ItemGridLayout xs={12}>
                    <RHFTextField
                      name="reason"
                      label="Reason"
                      placeholder="Enter reason"
                      multiline
                      rows={4}
                      fullWidth
                    />
                  </ItemGridLayout>
                </ContainerGridLayout>
              </BoxLayout>

              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 2,
                  mt: 4,
                }}
              >
                <Button
                  variant="outlined"
                  size="large"
                  onClick={handleCancel}
                  sx={{
                    height: "40px",
                    px: 1.5,
                    py: 1,
                    borderRadius: "10px",
                    bgcolor: "common.white",
                    color: "grayscale.600",
                    borderColor: "grayscale.300",
                    "&:hover": {
                      bgcolor: "common.white",
                      borderColor: "grayscale.400",
                    },
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  size="medium"
                  capitalize
                >
                  Close Account
                </Button>
              </BoxLayout>
            </FormProvider>
          </CommonCard>
        </>
      )}

      <CustomDrawer
        isDrawerOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        title="Filters"
        footer={true}
        isOk={true}
        okText="Apply Filters"
        isCancel={true}
        cancelText="Cancel"
        submitHandler={onApplyFilters}
        cancelBtnHandler={() => setIsFilterDrawerOpen(false)}
        showResetIcon={true}
        onFooterActionSubmit={onResetFilters}
        footerActionText="Reset"
        footerResetIcon={
          <RestoreIcon iconColor="grayscale.900" width="20px" height="20px" />
        }
      >
        <FormProvider methods={filterMethods}>
          <BoxLayout
            customStyles={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
              mt: 2,
            }}
          >
            <BoxLayout>
              <CustomLabel label="Status" />
              <SearchableSelect
                name="status"
                placeholder="Filter by transaction status"
                options={TRANSACTION_STATUS_FILTER_OPTIONS}
                getOptionLabel={(option: any) => option?.label ?? option?._id}
              />
            </BoxLayout>

            <BoxLayout>
              <CustomLabel label="Transfer Type" />
              <SearchableSelect
                name="transferType"
                placeholder="Select Transfer Type"
                options={TRANSFER_METHOD_OPTIONS}
                getOptionLabel={(option: any) => option?.label}
              />
            </BoxLayout>

            <BoxLayout>
              <CustomLabel label="Date Range" />
              <BoxLayout customStyles={{ display: "flex", gap: 2, mt: 1 }}>
                <BoxLayout customStyles={{ flex: 1 }}>
                  <RhfDatePicker name="dateFrom" label="From" fullWidth />
                </BoxLayout>
                <BoxLayout customStyles={{ flex: 1 }}>
                  <RhfDatePicker name="dateTo" label="To" fullWidth />
                </BoxLayout>
              </BoxLayout>
            </BoxLayout>
          </BoxLayout>
        </FormProvider>
      </CustomDrawer>
    </BoxLayout>
  );
}

export default CreateAccount;
