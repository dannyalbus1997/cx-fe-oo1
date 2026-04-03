"use client";

import React from "react";
import { Box, Typography, Card, Grid2 } from "@mui/material";
import dayjs from "dayjs";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import BusinessIcon from "@mui/icons-material/Business";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { PersonProfileIcon, CheckCircleIcon, PymentMethodsIcon, WatchLaterRoundedIcon } from "@root/components/icons";
import { PaymentMethodIcon, CreditCardIcon } from "@root/images";
import MassPayoutIcon from "@root/assets/dashboard-icons-super-admin/mass-payout-icon";
import { useGetBeneficiaryByIdQuery } from "@root/services/app/beneficiaries/beneficiaries-api";
import { getCountryName } from "@root/constants/countries";
import type { FiatBeneficiaryResponse } from "../fiat-beneficiaries-interface";

const normalizePaymentMethod = (raw: string): string => {
  const methodLower = raw.toLowerCase();

  if (methodLower.includes("faster")) return "FASTER_PAYMENTS";
  if (methodLower.includes("swift")) return "SWIFT";
  if (methodLower.includes("chaps")) return "CHAPS";
  if (methodLower.includes("sepa")) return "SEPA";

  return raw;
};

const buildAccountPaymentMethods = (account: any): string[] => {
  const methods: string[] = [];

  if (Array.isArray(account?.paymentMethodNames)) {
    account.paymentMethodNames.forEach((method: string) => {
      if (method) methods.push(normalizePaymentMethod(method));
    });
  }

  if (Array.isArray(account?.paymentMethods)) {
    account.paymentMethods.forEach((pm: any) => {
      if (pm?.name) methods.push(normalizePaymentMethod(pm.name));
    });
  }

  return Array.from(new Set(methods));
};

const collectBeneficiaryPaymentMethods = (accounts: any[], beneficiary: any): string[] => {
  const paymentMethodsSet = new Set<string>();

  accounts.forEach((account: any) => {
    buildAccountPaymentMethods(account).forEach((method) => paymentMethodsSet.add(method));
  });

  if (paymentMethodsSet.size === 0 && beneficiary) {
    const fallbackMethods: string[] = [];

    if (Array.isArray(beneficiary?.paymentMethods)) {
      fallbackMethods.push(...beneficiary.paymentMethods);
    } else if (Array.isArray(beneficiary?.transferMethods)) {
      fallbackMethods.push(...beneficiary.transferMethods);
    } else if (beneficiary?.transferMethod) {
      fallbackMethods.push(beneficiary.transferMethod);
    } else if (beneficiary?.paymentMethod) {
      fallbackMethods.push(beneficiary.paymentMethod);
    }

    fallbackMethods.forEach((method: string) => {
      if (method) paymentMethodsSet.add(normalizePaymentMethod(method));
    });
  }

  return Array.from(paymentMethodsSet);
};

const ViewFiatBeneficiaries = () => {
  const searchParams = useSearchParams();
  const beneficiaryId = searchParams.get("id");
  const accountId = searchParams.get("accountId");

  const {
    data: beneficiaryData,
    isFetching,
    isError,
    error,
  } = useGetBeneficiaryByIdQuery(
    { params: { beneficiaryId: beneficiaryId || "" } },
    { skip: !beneficiaryId },
  );

  const beneficiary = (beneficiaryData as FiatBeneficiaryResponse | null) || null;
  const beneficiaryTypeRaw = beneficiary?.type ?? beneficiary?.beneficiaryType;
  const beneficiaryType = beneficiaryTypeRaw
    ? beneficiaryTypeRaw.charAt(0).toUpperCase() + beneficiaryTypeRaw.slice(1).toLowerCase()
    : "";

  const firstName = beneficiary?.firstName ?? beneficiary?.first_name;
  const lastName = beneficiary?.lastName ?? beneficiary?.last_name;
  const companyName = beneficiary?.companyName ?? beneficiary?.company_name;
  const friendlyName = beneficiary?.friendlyName ?? beneficiary?.friendly_name;
  const dateOfBirth = beneficiary?.dateOfBirth ?? beneficiary?.date_of_birth ?? beneficiary?.dob;
  const beneficiaryAccounts = beneficiary?.beneficiaryAccounts ?? [];
  const country = beneficiary?.country ?? beneficiary?.countryName ?? beneficiaryAccounts[0]?.bankCountry ?? beneficiaryAccounts[0]?.beneficiaryCountry;
  const beneficiaryTypeLower = (beneficiaryTypeRaw ?? "").toLowerCase();
  const displayName = beneficiaryTypeLower === "corporate"
    ? companyName ?? friendlyName ?? beneficiary?.name ?? ""
    : firstName && lastName
      ? `${firstName} ${lastName}`.trim()
      : firstName ?? lastName ?? friendlyName ?? beneficiary?.name ?? "";

  const allTransformedAccounts = beneficiaryAccounts.map((account: any) => {
    const accountPaymentMethods = buildAccountPaymentMethods(account);

    return {
      id: account?.id ?? account?._id,
      accountFriendlyName: account?.accountFriendlyName ?? account?.bankAccountHolderName ?? displayName,
      bankAccountHolderName: account?.bankAccountHolderName ?? beneficiary?.bankAccountHolderName ?? beneficiary?.bank_account_holder_name ?? displayName,
      currencyCode: account?.currencyCode,
      iban: account?.iban,
      bic: account?.bicSwift ?? account?.bic,
      accountNumber: account?.accountNumber,
      bankName: account?.bankName ?? beneficiary?.bankName,
      city: account?.bankCity ?? beneficiary?.city ?? beneficiary?.beneficiaryCity,
      bankCountry: account?.bankCountry ?? account?.bank_country ?? account?.bankCountryCode ?? undefined,
      beneficiaryCountry: account?.beneficiaryCountry ?? account?.beneficiary_country ?? beneficiary?.beneficiaryCountry ?? beneficiary?.beneficiary_country ?? undefined,
      sortCode: account?.sortCode ?? beneficiary?.sortCode ?? beneficiary?.sort_code,
      address: account?.bankAddress ?? beneficiary?.address ?? beneficiary?.beneficiaryAddress ?? beneficiary?.addressLine1,
      postCode: account?.bankPostCode ?? beneficiary?.postCode ?? beneficiary?.post_code ?? beneficiary?.postalCode,
      recipientReference: account?.recipientReference ?? beneficiary?.recipientReference ?? beneficiary?.recipient_reference,
      createdAt: account?.createdAt ?? account?.created,
      paymentMethods: accountPaymentMethods,
    };
  });

  const filteredBeneficiaryAccounts = accountId
    ? beneficiaryAccounts.filter((acc: any) => (acc?.id ?? acc?._id) === accountId)
    : beneficiaryAccounts;

  const transformedAccounts = accountId
    ? allTransformedAccounts.filter((acc: any) => acc.id === accountId)
    : allTransformedAccounts;

  // When a specific account is selected (accountId in URL), show only that account's currency
  const accountsForCurrency = filteredBeneficiaryAccounts;
  const uniqueCurrencies = new Set<string>();
  accountsForCurrency.forEach((account: any) => {
    if (account?.currencyCode) {
      uniqueCurrencies.add(account.currencyCode);
    }
  });
  // Only add beneficiary-level currencies when viewing all accounts (no accountId)
  if (!accountId) {
    if (beneficiary?.currency) {
      const currencies = Array.isArray(beneficiary.currency)
        ? beneficiary.currency
        : [beneficiary.currency];
      currencies.forEach((curr: string) => {
        if (curr) uniqueCurrencies.add(curr);
      });
    }
    if (beneficiary?.currencyCode) {
      uniqueCurrencies.add(beneficiary.currencyCode);
    }
  }
  const currencies = Array.from(uniqueCurrencies);
  const currency = currencies.length > 0 ? currencies.join(", ") : "";

  const paymentMethods = collectBeneficiaryPaymentMethods(filteredBeneficiaryAccounts, beneficiary);

  const displayedBankCountries = (() => {
    const set = new Set<string>();
    transformedAccounts.forEach((acc: any) => {
      const code = acc?.bankCountry ?? acc?.beneficiaryCountry ?? undefined;
      if (code) set.add(String(code));
    });
    if (set.size === 0) return country ? getCountryName(country) : "-";
    if (set.size === 1) return getCountryName(Array.from(set)[0]);
    return Array.from(set).map((c) => getCountryName(c)).join(", ");
  })();

  if (isFetching) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
          pt: { xs: 1, md: 2 },
          pl: { xs: 1, md: 2 },
          pr: { xs: 1, md: 0 },
          alignItems: "center",
          justifyContent: "center",
          minHeight: "400px",
        }}
      >
        <Typography variant="textMd" color="grayscale.500">
          Loading beneficiary details...
        </Typography>
      </Box>
    );
  }

  if (isError || !beneficiary) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
          pt: { xs: 1, md: 2 },
          pl: { xs: 1, md: 2 },
          pr: { xs: 1, md: 0 },
          alignItems: "center",
          justifyContent: "center",
          minHeight: "400px",
        }}
      >
        <Typography variant="textMd" color="error">
          {error ? "Error loading beneficiary details. Please try again." : "Beneficiary not found."}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1,
        pt: { xs: 1, md: 2 },
        pl: { xs: 1, md: 2 },
        pr: { xs: 1, md: 0 },
      }}
    >
      <Typography variant="textLgBold" color="grayscale.800">
        Beneficiary Details
      </Typography>
      <Typography variant="textSm" color="grayscale.600">
        View complete beneficiary information including name and account details
      </Typography>

      <Card
        sx={{
          mt: { xs: 2, md: 3 },
          width: "100%",
          maxWidth: "1920px",
          borderRadius: "12px",
          border: "1px solid",
          borderColor: "grayscale.300",
          padding: { xs: 2, md: 3 },
          bgcolor: "common.white",
          boxShadow: "none",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              justifyContent: "flex-start",
              alignItems: "flex-start",
              gap: { xs: 2, lg: 4 },
            }}
          >
            <Box sx={{ flex: 1, maxWidth: { xs: "100%", lg: "400px" }, width: { xs: "100%", lg: "auto" } }}>
              <Typography variant="textLgBold" color="grayscale.800">
                Beneficiary Type
              </Typography>

              <Typography variant="textSm" color="grayscale.600" sx={{ mt: 0.5, display: 'block' }}
              >
                Whether you've added a business or individual
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
                alignItems: "flex-start",
                flexShrink: 0,
                width: { xs: "100%", lg: "auto" },
              }}
            >
              <Typography variant="textSm" color="grayscale.800">
                Beneficiary Type <span style={{ color: "#d32f2f" }}>*</span>
              </Typography>

              <Box
                sx={{
                  width: { xs: "100%", lg: "440px" },
                  minHeight: { xs: "auto", lg: "76px" },
                  height: { xs: "auto", lg: "76px" },
                  borderRadius: "12px",
                  border: "1px solid #5912C5",
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  bgcolor: "common.white",
                }}
              >
                <Box
                  sx={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "8px",
                    bgcolor: "primary.100",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {beneficiaryType === "Individual" || beneficiaryType === "individual" ? (
                    <PersonOutlineIcon
                      sx={{
                        fontSize: "24px",
                        color: "primary.800",
                      }}
                    />
                  ) : (
                    <BusinessIcon
                      sx={{
                        fontSize: "24px",
                        color: "primary.800",
                      }}
                    />
                  )}
                </Box>

                <Typography
                  variant="textSmMedium"
                  color="grayscale.900"
                  sx={{ flex: 1 }}
                >
                  {beneficiaryType || "Individual"}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    bgcolor: "success.100",
                    borderRadius: "4px",
                    px: 1,
                    py: 0.5,
                  }}
                >
                  <CheckCircleIcon
                    sx={{
                      fontSize: "16px",
                      color: "success.600",
                    }}
                  />
                  <Typography
                    variant="textSm"
                    sx={{
                      color: "success.600",
                      fontWeight: 600,
                    }}
                  >
                    Selected
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "12px",
              padding: { xs: 2, md: "16px" },
              bgcolor: "common.white",
              alignSelf: "flex-start",
              ml: { xs: 0, lg: "calc(400px + 32px)" },
              width: { xs: "100%", lg: "calc(100% - 400px - 32px)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <PersonProfileIcon
                width="20px"
                height="20px"
                iconColor="primary.800"
              />
              <Typography variant="textMdBold" color="grayscale.800">
                Beneficiary Details
              </Typography>
            </Box>

            <Grid2 container spacing={{ xs: 2, md: 3 }}>
              <Grid2 size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  {beneficiaryTypeLower === "corporate" ? (
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                        Company Name
                      </Typography>
                      <Typography variant="textSmBold" color="grayscale.900">
                        {displayName || "-"}
                      </Typography>
                    </Box>
                  ) : (
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                        First Name
                      </Typography>
                      <Typography variant="textSmBold" color="grayscale.900">
                        {firstName || "-"}
                      </Typography>
                    </Box>
                  )}

                  <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                      Friendly Name
                    </Typography>
                    <Typography variant="textSmBold" color="grayscale.900">
                      {friendlyName || "-"}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                      Currency
                    </Typography>
                    <Typography variant="textSmBold" color="grayscale.900">
                      {currency || "-"}
                    </Typography>
                  </Box>
                </Box>
              </Grid2>

              <Grid2 size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  {beneficiaryTypeLower !== "corporate" && (
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                        Last Name
                      </Typography>
                      <Typography variant="textSmBold" color="grayscale.900">
                        {lastName || "-"}
                      </Typography>
                    </Box>
                  )}

                  {/* Date of Birth - Only show for individual */}
                  {beneficiaryTypeLower !== "corporate" && (
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                        Date of Birth
                      </Typography>
                      <Typography variant="textSmBold" color="grayscale.900">
                        {dateOfBirth ? dayjs(dateOfBirth).format("DD/MM/YYYY") : "-"}
                      </Typography>
                    </Box>
                  )}

                  <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                      Country
                    </Typography>
                    <Typography variant="textSmBold" color="grayscale.900">
                      {displayedBankCountries}
                    </Typography>
                  </Box>
                </Box>
              </Grid2>
            </Grid2>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "12px",
              padding: { xs: 2, md: "16px" },
              bgcolor: "common.white",
              alignSelf: "flex-start",
              ml: { xs: 0, lg: "calc(400px + 32px)" },
              width: { xs: "100%", lg: "calc(100% - 400px - 32px)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Image
                  src={PaymentMethodIcon}
                  alt="Payment Method"
                  width={20}
                  height={20}
                  unoptimized
                  style={{
                    width: "20px",
                    height: "20px",
                    objectFit: "contain",
                  }}
                />
              </Box>
              <Typography variant="textMdBold" color="grayscale.800">
                Payment Method
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: 1.5,
              }}
            >
              {paymentMethods.length > 0 ? (
                paymentMethods.map((method: string) => {
                  const methodLower = method.toLowerCase();
                  const isFasterPayments = methodLower.includes("faster") || methodLower.includes("faster payments");
                  const isSwift = methodLower.includes("swift");
                  const isChaps = methodLower.includes("chaps");

                  return (
                    <Box
                      key={method}
                      sx={{
                        flex: 1,
                        border: "1px solid",
                        borderColor: "grayscale.300",
                        borderRadius: "12px",
                        padding: "12px",
                        bgcolor: "common.white",
                        position: "relative",
                        display: "flex",
                        flexDirection: "column",
                        gap: 0.75,
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          {isFasterPayments ? (
                            <PymentMethodsIcon
                              sx={{
                                fontSize: "24px",
                                color: "primary.800",
                              }}
                            />
                          ) : isSwift ? (
                            <Box
                              sx={{
                                width: "24px",
                                height: "24px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                              }}
                            >
                              <Image
                                src={CreditCardIcon}
                                alt="SWIFT"
                                width={24}
                                height={24}
                                unoptimized
                                style={{
                                  width: "24px",
                                  height: "24px",
                                  objectFit: "contain",
                                }}
                              />
                            </Box>
                          ) : isChaps ? (
                            <WatchLaterRoundedIcon
                              width="24px"
                              height="24px"
                              iconColor="primary.800"
                            />
                          ) : (
                            <PymentMethodsIcon
                              sx={{
                                fontSize: "24px",
                                color: "primary.800",
                              }}
                            />
                          )}
                          <Typography variant="textSmBold" color="grayscale.900">
                            {method}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                            bgcolor: "success.100",
                            borderRadius: "4px",
                            px: 1,
                            py: 0.5,
                          }}
                        >
                          <CheckCircleIcon
                            width="16px"
                            height="16px"
                            iconColor="success.600"
                          />
                          <Typography
                            variant="textSm"
                            sx={{
                              color: "success.600",
                              fontWeight: 600,
                            }}
                          >
                            Selected
                          </Typography>
                        </Box>
                      </Box>
                      <Typography variant="textSm" color="grayscale.600">
                        {isFasterPayments
                          ? "Instant payments within the UK. Funds should arrive within a maximum of 2 hours."
                          : isSwift
                            ? "Global payments. Funds should arrive within 2-5 working days depending on destination country and intermediary banks."
                            : isChaps
                              ? "High value payments within the UK. Funds should arrive within 2 hours on business days if instructed before 2:30 PM GMT."
                              : "Payment method enabled for this beneficiary."}
                      </Typography>
                    </Box>
                  );
                })
              ) : (
                <Typography variant="textSm" color="grayscale.500">
                  No payment methods available
                </Typography>
              )}
            </Box>
          </Box>

          {transformedAccounts.length > 0 ? (
            transformedAccounts.map((account: any, accountIndex: number) => (
              <Box
                key={account.id || accountIndex}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  border: "1px solid",
                  borderColor: "grayscale.300",
                  borderRadius: "12px",
                  padding: { xs: 2, md: "16px" },
                  bgcolor: "common.white",
                  alignSelf: "flex-start",
                  ml: { xs: 0, lg: "calc(400px + 32px)" },
                  width: { xs: "100%", lg: "calc(100% - 400px - 32px)" },
                  mt: accountIndex > 0 ? 2 : 0,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <MassPayoutIcon
                      sx={{
                        fontSize: "23px",
                        color: "#312E81",
                        "& path": {
                          fill: "#312E81",
                        },
                      }}
                    />
                    <Typography variant="textMdBold" color="grayscale.800">
                      Bank Account & Address Details
                      {!accountId && allTransformedAccounts.length > 1 && ` (Account ${accountIndex + 1})`}
                    </Typography>
                  </Box>

                </Box>

                <Grid2 container spacing={{ xs: 2, md: 3 }}>
                  <Grid2 size={{ xs: 12, md: 6 }}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                      }}
                    >                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                          Bank Account Holder Name
                        </Typography>
                        <Typography variant="textSmBold" color="grayscale.900">
                          {account.bankAccountHolderName || "-"}
                        </Typography>
                      </Box>

                      {(!account.paymentMethods || account.paymentMethods.length === 0) && (
                        <>
                          {account.bankName && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                Bank Name
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.bankName}
                              </Typography>
                            </Box>
                          )}
                          {account.iban && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                IBAN
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.iban}
                              </Typography>
                            </Box>
                          )}
                          {account.bic && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                BIC/SWIFT
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.bic}
                              </Typography>
                            </Box>
                          )}
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Beneficiary's City
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.city || "-"}
                            </Typography>
                          </Box>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Beneficiary's Country
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.beneficiaryCountry ? getCountryName(account.beneficiaryCountry) : "-"}
                            </Typography>
                          </Box>
                          {account.sortCode && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                Sort Code
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.sortCode}
                              </Typography>
                            </Box>
                          )}
                        </>
                      )}

                      {(account.paymentMethods?.includes("FASTER_PAYMENTS") || account.currencyCode === "GBP") && (
                        <>
                          {account.sortCode && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                Sort Code
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.sortCode}
                              </Typography>
                            </Box>
                          )}
                        </>
                      )}

                      {/* SWIFT and SEPA share BIC, City, Country – show once when either is present */}
                      {(account.paymentMethods?.includes("SWIFT") || account.paymentMethods?.includes("SEPA")) && (
                        <>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Bank Country
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.bankCountry ? getCountryName(account.bankCountry) : "-"}
                            </Typography>
                          </Box>
                          {account.paymentMethods?.includes("SWIFT") && (
                            <>
                              <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                  Beneficiary's City
                                </Typography>
                                <Typography variant="textSmBold" color="grayscale.900">
                                  {account.city || "-"}
                                </Typography>
                              </Box>
                              <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                  Beneficiary's Country
                                </Typography>
                                <Typography variant="textSmBold" color="grayscale.900">
                                  {account.beneficiaryCountry ? getCountryName(account.beneficiaryCountry) : "-"}
                                </Typography>
                              </Box>
                            </>
                          )}
                          {account.bic && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                BIC/SWIFT Code
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.bic}
                              </Typography>
                            </Box>
                          )}
                        </>
                      )}

                      {account.paymentMethods?.includes("CHAPS") && (
                        <>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Beneficiary's City
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.city || "-"}
                            </Typography>
                          </Box>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Beneficiary's Country
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.beneficiaryCountry ? getCountryName(account.beneficiaryCountry) : "-"}
                            </Typography>
                          </Box>
                          {account.sortCode && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                Sort Code
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.sortCode}
                              </Typography>
                            </Box>
                          )}
                        </>
                      )}

                      {account.bankName && (
                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                            Bank Name
                          </Typography>
                          <Typography variant="textSmBold" color="grayscale.900">
                            {account.bankName}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Grid2>

                  <Grid2 size={{ xs: 12, md: 6 }}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                      }}
                    >
                      {(!account.paymentMethods || account.paymentMethods.length === 0) && (
                        <>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Beneficiary's Address
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.address || "-"}
                            </Typography>
                          </Box>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Beneficiary's Post Code
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.postCode || "-"}
                            </Typography>
                          </Box>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Account Number
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.accountNumber || "-"}
                            </Typography>
                          </Box>
                          {account.recipientReference && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                Recipient Reference
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.recipientReference}
                              </Typography>
                            </Box>
                          )}
                        </>
                      )}

                      {(account.paymentMethods?.includes("FASTER_PAYMENTS") || account.currencyCode === "GBP") && (
                        <>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Account Number
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.accountNumber || "-"}
                            </Typography>
                          </Box>
                          {account.recipientReference && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                Recipient Reference
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.recipientReference}
                              </Typography>
                            </Box>
                          )}
                        </>
                      )}

                      {/* SWIFT and SEPA share Address, Postal Code, IBAN, Recipient Reference – show once when either is present */}
                      {(account.paymentMethods?.includes("SWIFT") || account.paymentMethods?.includes("SEPA")) && (
                        <>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Beneficiary's Address
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.address || "-"}
                            </Typography>
                          </Box>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Beneficiary's Postal Code
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.postCode || "-"}
                            </Typography>
                          </Box>
                          {account.iban && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                IBAN
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.iban}
                              </Typography>
                            </Box>
                          )}
                          {account.recipientReference && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                Recipient Reference
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.recipientReference}
                              </Typography>
                            </Box>
                          )}
                        </>
                      )}

                      {account.paymentMethods?.includes("CHAPS") && (
                        <>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Beneficiary's Post Code
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.postCode || "-"}
                            </Typography>
                          </Box>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                              Account Number
                            </Typography>
                            <Typography variant="textSmBold" color="grayscale.900">
                              {account.accountNumber || "-"}
                            </Typography>
                          </Box>
                          {account.recipientReference && (
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                                Recipient Reference
                              </Typography>
                              <Typography variant="textSmBold" color="grayscale.900">
                                {account.recipientReference}
                              </Typography>
                            </Box>
                          )}
                        </>
                      )}

                    </Box>
                  </Grid2>
                </Grid2>
              </Box>
            ))
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                border: "1px solid",
                borderColor: "grayscale.300",
                borderRadius: "12px",
                padding: { xs: 2, md: "16px" },
                bgcolor: "common.white",
                alignSelf: "flex-start",
                ml: { xs: 0, lg: "calc(400px + 32px)" },
                width: { xs: "100%", lg: "calc(100% - 400px - 32px)" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <MassPayoutIcon
                  sx={{
                    fontSize: "23px",
                    color: "#312E81",
                    "& path": {
                      fill: "#312E81",
                    },
                  }}
                />
                <Typography variant="textMdBold" color="grayscale.800">
                  Bank Account & Address Details
                </Typography>
              </Box>
              <Typography variant="textSm" color="grayscale.500">
                No accounts found for this beneficiary.
              </Typography>
            </Box>
          )}
        </Box>
      </Card>
    </Box>
  );
};

export default ViewFiatBeneficiaries;