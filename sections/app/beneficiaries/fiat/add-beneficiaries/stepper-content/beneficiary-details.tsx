 "use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Box, Typography, Grid2, Stack, Radio } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Business";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { PymentMethodsIcon } from "@root/components/icons";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import Image from "next/image";
import { CreditCardIcon } from "@root/images";
import { CustomLabel } from "@root/components";
import { useFormContext, Controller } from "react-hook-form";
import { RHFTextField, RhfDatePicker, RhfSelect } from "@root/components/rhf";
import SearchableSelect from "@root/components/rhf/SearchableSelect";
import { Country } from "country-state-city";
import { COUNTRIES, EUR_ALLOWED_COUNTRY_NAMES, UK_COUNTRY_ALPHA2, getCountryName } from "@root/constants/countries";
import { Button } from "@root/components";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import dayjs from "dayjs";
import { useGetServiceProviderPaymentMethodsQuery } from "@root/services/app/service-provider/service-provider-api";


const BeneficiaryDetails = ({ onNext, beneficiaryId }: { onNext: () => void; activeStep: number; beneficiaryId?: string | null }) => {

  const router = useRouter();
  const { control, watch, setValue, handleSubmit } = useFormContext();
  const currency = watch("currency");
  const beneficiaryType = watch("beneficiaryType");
  const paymentMethod = watch("paymentMethod");
  const paymentMethods = Array.isArray(paymentMethod) ? paymentMethod : [];
  const beneficiaryCountry = watch("beneficiaryCountry");
  const bankCountry = watch("bankCountry");

  useEffect(() => {
    if (!beneficiaryType) {
      setValue("beneficiaryType", "individual");
    }
  }, [beneficiaryType, setValue]);

  const prevCurrencyRef = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (prevCurrencyRef.current !== currency) {
      prevCurrencyRef.current = currency;
      if (currency) {
        setValue("bankCountry", null, { shouldValidate: false });
        setValue("beneficiaryCountry", null, { shouldValidate: false });
        setValue("paymentMethod", [], { shouldValidate: false });
      }
    }
  }, [currency, setValue]);

  const { data: paymentMethodsData } = useGetServiceProviderPaymentMethodsQuery(
    { params: { currencyCode: currency } },
    { skip: !currency }
  );

  const availablePaymentMethods = useMemo(
    () => paymentMethodsData?.data?.records ?? [],
    [paymentMethodsData]
  );


  const eurFilteredCountries =
    currency === "EUR"
      ? COUNTRIES.filter((c) => EUR_ALLOWED_COUNTRY_NAMES.includes(c.name as any))
        .map((c) => ({
          ...c,
          isoCode: c.alpha2,
          country: c.name,
        }))
      : undefined;


  const ukFilteredCountry =
    currency === "GBP"
      ? COUNTRIES.filter((c) => c.alpha2 === UK_COUNTRY_ALPHA2).map((c) => ({
        ...c,
        isoCode: c.alpha2,
        country: c.name,
      }))
      : undefined;

  const beneficiaryDetailsFormFields = (
    <>
      {beneficiaryType === "corporate" ? (
        <>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFTextField
              name="companyName"
              label="Company Name"
              placeholder="Enter company name"
              required
              disabled={!!beneficiaryId}
              sx={{
                "& .MuiOutlinedInput-root": {
                  minHeight: { xs: 40, sm: 44 },
                  "& input": { padding: { xs: "8px 12px", sm: "10px 12px" } },
                },
              }}
            />
          </Grid2>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFTextField
              name="friendlyName"
              label="Friendly Name"
              placeholder="Enter friendly name"
              sx={{
                "& .MuiOutlinedInput-root": {
                  minHeight: { xs: 40, sm: 44 },
                  "& input": { padding: { xs: "8px 12px", sm: "10px 12px" } },
                },
              }}
            />
          </Grid2>
        </>
      ) : (
        <>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFTextField
              name="firstName"
              label="First Name"
              placeholder="Enter first name"
              required
              disabled={!!beneficiaryId}
              sx={{
                "& .MuiOutlinedInput-root": {
                  minHeight: { xs: 40, sm: 44 },
                  "& input": { padding: { xs: "8px 12px", sm: "10px 12px" } },
                },
              }}
            />
          </Grid2>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFTextField
              name="lastName"
              label="Last Name"
              placeholder="Enter last name"
              required
              disabled={!!beneficiaryId}
              sx={{
                "& .MuiOutlinedInput-root": {
                  minHeight: { xs: 40, sm: 44 },
                  "& input": { padding: { xs: "8px 12px", sm: "10px 12px" } },
                },
              }}
            />
          </Grid2>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFTextField
              name="friendlyName"
              label="Friendly Name"
              placeholder="Enter friendly name"
              sx={{
                "& .MuiOutlinedInput-root": {
                  minHeight: { xs: 40, sm: 44 },
                  "& input": { padding: { xs: "8px 12px", sm: "10px 12px" } },
                },
              }}
            />
          </Grid2>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <RhfDatePicker
              name="dateOfBirth"
              label="Date of Birth"
              fullWidth
              size="small"
              disabled={!!beneficiaryId}
              {...({
                inputFormat: "dd/MM/yyyy",
                disableMaskedInput: true,
                maxDate: dayjs(),
                textFieldSlotProps: {
                  placeholder: "dd/mm/yyyy",
                  inputProps: { inputMode: "numeric", placeholder: "dd/mm/yyyy" },
                  sx: {
                    "& .MuiOutlinedInput-root": {
                      minHeight: { xs: 40, sm: 44 },
                      "& input": { padding: { xs: "8px 12px", sm: "10px 12px" } },
                    },
                  },
                },
              } as any)}
            />
          </Grid2>
        </>
      )}
      <Grid2 size={{ xs: 12, md: 6 }}>
        <CustomLabel label="Currency" required />
        <RhfSelect
          name="currency"
          placeholder="Select"
          options={["GBP", "EUR"]}
          sx={{
            "& .MuiOutlinedInput-root": {
              minHeight: { xs: 40, sm: 44 },
              "& .MuiSelect-select": { padding: { xs: "8px 12px", sm: "10px 12px" }, paddingRight: { xs: "32px", sm: "36px" } },
            },
            "& .MuiSelect-icon": {
              right: 12,
              color: "grayscale.600",
              display: "block",
            },
          }}
        />
      </Grid2>
      <Grid2 size={{ xs: 12, md: 6 }}>
        {currency === "EUR" ? (
          <SearchableSelect
            name="bankCountry"
            label={beneficiaryType === "corporate" ? "Bank  Country" : "Bank Country"}
            options={eurFilteredCountries ?? []}
            size="small"
            placeholder="Select Country"
            required
            getOptionLabel={(c) => {
              if (!c) return "";
              if (typeof c === "string") return getCountryName(c);
              return c?.name || c?.country || getCountryName(c?.isoCode ?? c?.alpha2) || "";
            }}
            isOptionEqualToValue={(o, v) => o?.isoCode === v?.isoCode}
          />
        ) : currency === "GBP" ? (
          <SearchableSelect
            name="bankCountry"
            label={beneficiaryType === "corporate" ? "Bank Account Country" : "Country"}
            options={ukFilteredCountry ?? []}
            size="small"
            placeholder="Select Country"
            required
            getOptionLabel={(c) => {
              if (!c) return "";
              if (typeof c === "string") return getCountryName(c);
              return c?.name || c?.country || getCountryName(c?.isoCode ?? c?.alpha2) || "";
            }}
            isOptionEqualToValue={(o, v) => o?.isoCode === v?.isoCode}
          />
        ) : (
          <SearchableSelect
            name="bankCountry"
            label={beneficiaryType === "corporate" ? "Bank Account Country" : "Country"}
            options={Country.getAllCountries()}
            size="small"
            placeholder="Select Country"
            required
            getOptionLabel={(c) => {
              if (!c) return "";
              if (typeof c === "string") return getCountryName(c);
              return c?.name || c?.country || getCountryName(c?.isoCode ?? c?.alpha2) || "";
            }}
            isOptionEqualToValue={(o, v) => o?.isoCode === v?.isoCode}
          />
        )}
      </Grid2>
    </>
  );

  return (
    <Box sx={{ width: "100%", bgcolor: "common.white", borderRadius: "14px", p: { xs: 1.5, sm: 2, md: 2.5 } }}>
      {(!beneficiaryId || currency) && (
        <Grid2 container spacing={{ xs: 1.5, sm: 2, md: 2 }}>
          <Grid2 size={{ xs: 12, md: 3 }}>
            <Typography
              variant="textLgMedium"
              color="grayscale.800"
              sx={{ mb: 0 }}
            >
              Beneficiary Type
            </Typography>
            <Typography variant={"textSm" as any} color="grayscale.500" sx={{ display: "block" }}>
              Select whether you're adding a corporate or individual
            </Typography>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 9 }}>
            <Stack>
              <Typography variant={"textSmMedium" as any} color="grayscale.800" sx={{ mb: 1 }}>
                Beneficiary Type <span style={{ color: "#d32f2f" }}>*</span>
              </Typography>
              <Controller
                name="beneficiaryType"
                control={control}
                defaultValue="individual"
                render={({ field, fieldState: { error } }) => {
                  const options = [
                    { label: "Individual", value: "individual", Icon: PersonIcon },
                    { label: "Corporate", value: "corporate", Icon: BusinessIcon },
                  ];

                  return (
                    <>
                      <Grid2 container sx={{ maxWidth: { xs: "100%", sm: 860, md: 490 } }} spacing={{ xs: 1.5, sm: 2, md: 2 }}>
                        {options.map((opt) => {
                          const selected = field.value === opt.value;
                          const Icon = opt.Icon;
                          return (
                            <Grid2 size={{ xs: 12, sm: 6 }} key={opt.value}>
                              <Box
                                onClick={() => !beneficiaryId && field.onChange(opt.value)}
                                sx={{
                                  cursor: beneficiaryId ? "not-allowed" : "pointer",
                                  opacity: beneficiaryId && !selected ? 0.6 : 1,
                                  width: "100%",
                                  maxWidth: { xs: "100%", sm: 260, md: 240 },
                                  height: { xs: 120, sm: 140 },
                                  borderRadius: "12px",
                                  border: selected
                                    ? "1px solid var(--Color-Secondary-800, #5912C5)"
                                    : "1px solid #E9E9EE",
                                  boxShadow: selected ? "0 6px 18px rgba(89,18,197,0.06)" : "none",
                                  pt: { xs: "10px", sm: "12px" },
                                  pr: { xs: "12px", sm: "16px" },
                                  pb: { xs: "10px", sm: "12px" },
                                  pl: { xs: "12px", sm: "16px" },
                                  position: "relative",
                                  bgcolor: selected ? "rgba(89,18,197,0.03)" : "transparent",
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: { xs: 0.75, sm: 1 },
                                }}
                              >
                                <Box sx={{ width: { xs: 40, sm: 48 }, height: { xs: 40, sm: 48 }, bgcolor: "grayscale.100", borderRadius: 1.5, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                  <Icon sx={{ color: "var(--Color-Primary-800, #312E81)", fontSize: { xs: 20, sm: 24 } }} />
                                </Box>
                                <Typography variant={"textMdMedium" as any} color="grayscale.800" sx={{ fontSize: { xs: "14px", sm: "16px" } }}>
                                  {opt.label}
                                </Typography>
                                <Radio
                                  checked={selected}
                                  sx={{
                                    position: "absolute",
                                    right: { xs: 6, sm: 8 },
                                    top: { xs: 6, sm: 8 },
                                    color: "grayscale.400",
                                    "&.Mui-checked": {
                                      color: "var(--Color-Secondary-800, #5912C5)",
                                    },
                                  }}
                                />
                              </Box>
                            </Grid2>
                          );
                        })}
                      </Grid2>
                      {error && (
                        <Typography variant={"textSm" as any} color="error.main" sx={{ mt: 1 }}>
                          {error.message}
                        </Typography>
                      )}
                    </>
                  );
                }}
              />
            </Stack>
          </Grid2>
        </Grid2>
      )}

      {beneficiaryId ? (
        currency ? (
          <>
            <Box sx={{ mt: { xs: 3, md: 3 }, ml: { xs: 0, md: "25%" } }}>
              <Typography variant="textLgMedium" color="grayscale.800" sx={{ mb: 0 }}>
                Beneficiary Details
              </Typography>
            </Box>
            <Grid2
              container
              spacing={{ xs: 1.5, sm: 2, md: 2 }}
              sx={{ mt: { xs: 0.75, md: 1 }, ml: { xs: 0, md: "25%" } }}
            >
              <Grid2 size={{ xs: 12, md: 12 }}>
                <Stack>
                  <Grid2 container spacing={{ xs: 1.5, sm: 2, md: 2 }} sx={{ pt: 0, pb: 0, mt: -0.25 }}>
                    {beneficiaryDetailsFormFields}
                  </Grid2>
                </Stack>
              </Grid2>
            </Grid2>
          </>
        ) : (
          <Grid2
            container
            spacing={{ xs: 1.5, sm: 2, md: 2 }}
            sx={{ mt: { xs: 0, md: 0.2 } }}
          >
            <Grid2 size={{ xs: 12, md: 3 }}>
              <Typography variant="textLgMedium" color="grayscale.800" sx={{ mb: 0 }}>
                Beneficiary Details
              </Typography>
              <Typography variant={"textSm" as any} color="grayscale.500" sx={{ display: "block" }}>
                Information of the recipient receiving the funds, including name, account details, and payment method.
              </Typography>
            </Grid2>
            <Grid2 size={{ xs: 12, md: 9 }}>
              <Stack>
                <Grid2
                  container
                  spacing={{ xs: 1.5, sm: 2, md: 2 }}
                  sx={{ pt: 0, pb: 0, mt: -0.25 }}
                >
                  {beneficiaryDetailsFormFields}
                </Grid2>
              </Stack>
            </Grid2>
          </Grid2>
        )
      ) : (
        <>
          <Box
            sx={{
              mt: { xs: 3, md: 3 },
              ml: { xs: 0, md: "25%"},
            }}
          >
            <Typography variant="textMdMedium" color="grayscale.800" sx={{ mb: 0 }}>
              Beneficiary Details
            </Typography>
          </Box>
          <Grid2
            container
            spacing={{ xs: 1.5, sm: 2, md: 2 }}
            sx={{
              mt: { xs: 0.75, md: 1 },
              ml: { xs: 0, md: "25%" },
            }}
          >
            <Grid2 size={{ xs: 12, md: 12 }}>
              <Stack>
                <Grid2 container spacing={{ xs: 1.5, sm: 2, md: 2 }} sx={{ py: 0, pt: 0.5 }}>
                  {beneficiaryDetailsFormFields}
                </Grid2>
              </Stack>
            </Grid2>
          </Grid2>
        </>
      )}

      {(currency === "EUR" || currency === "GBP") && (
        <>
          <Grid2
            container
            spacing={{ xs: 1.5, sm: 2, md: 2 }}
            sx={{ mt: { xs: 2, md: 3 } }}
            alignItems="flex-start"
          >
            <Grid2 size={{ xs: 12, md: 3 }}>
              <Typography
                variant="textLgMedium"
                color="grayscale.800"
                sx={{ mb: 0 }}
              >
                Payment Method
              </Typography>
              <Typography variant={"textSm" as any} color="grayscale.500" sx={{ display: "block" }}>
                Choose how you want to send payments to this beneficiary
              </Typography>
            </Grid2>

            <Grid2 size={{ xs: 12, md: 9 }}>
              <Controller
                name="paymentMethod"
                control={control}
                render={({ field, fieldState: { error } }) => {
                  // Map API payment method name to UI label, icon and description
                  const mapPaymentMethodMeta = (methodName: string) => {
                    const upperName = methodName.toUpperCase();
                    if (upperName === "SEPA") {
                      return {
                        label: "SEPA",
                        Icon: PymentMethodsIcon,
                        description:
                          "Payments within EUR zone sent via the SEPA or SEPA Instant scheme",
                      };
                    }
                    if (upperName === "SWIFT") {
                      return {
                        label: "SWIFT",
                        Icon: AccountBalanceIcon,
                        description:
                          "Global payments. Funds should arrive within 2-5 working days depending on destination country and intermediary banks.",
                      };
                    }
                    if (upperName === "FASTER_PAYMENTS") {
                      return {
                        label: "Faster Payments",
                        Icon: PymentMethodsIcon,
                        description:
                          "Instant payments within the UK. Funds should arrive within a maximum of 2 hours.",
                      };
                    }

                    // Generic fallback: prettify the name and use default icon/description
                    const prettifiedLabel = methodName
                      .toLowerCase()
                      .split("_")
                      .map((word) =>
                        word.length <= 4 ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(" ");

                    return {
                      label: prettifiedLabel,
                      Icon: PymentMethodsIcon,
                      description: "Payment method available for this currency.",
                    };
                  };

                  const options = availablePaymentMethods.map((pm: any) => {
                    const meta = mapPaymentMethodMeta(pm.name);
                    return {
                      label: meta.label,
                      value: pm.name,
                      Icon: meta.Icon,
                      description: meta.description,
                    };
                  });
                  const currentValue = Array.isArray(field.value) ? field.value : [];

                  const handleToggle = (value: string) => {
                    const newValue = currentValue.includes(value)
                      ? currentValue.filter((v) => v !== value)
                      : [...currentValue, value];
                    field.onChange(newValue);
                  };

                  return (
                    <Box sx={{ mt: { xs: 1.5, md: 0 }, width: "100%" }}>
                      {currency === "GBP" ? (
                        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 1.5 }}>
                          {options.map((opt) => {
                            const selected = currentValue.includes(opt.value);
                            const Icon = opt.Icon;
                            return (
                              <Box
                                key={opt.value}
                                onClick={() => handleToggle(opt.value)}
                                sx={{
                                  flex: 1,
                                  border: selected ? "1px solid var(--Color-Primary-800, #312E81)" : "1px solid #E9E9EE",
                                  borderRadius: "12px",
                                  padding: "8px",
                                  bgcolor: selected ? "rgba(49,46,129,0.03)" : "common.white",
                                  position: "relative",
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 0.5,
                                  cursor: "pointer",
                                }}
                              >
                                <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <Box sx={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                      {opt.value === "SWIFT" ? (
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
                                      ) : (
                                        <Icon sx={{ fontSize: 24, color: opt.value === "FASTER_PAYMENTS" ? "var(--Color-Secondary-800, #5912C5)" : "var(--Color-Primary-800, #312E81)" }} />
                                      )}
                                    </Box>
                                    <Typography variant={"textSmBold" as any} color="grayscale.900">
                                      {opt.label}
                                    </Typography>
                                  </Box>

                                  {selected ? (
                                    <CheckCircleIcon
                                      sx={{
                                        color: "var(--Color-Secondary-800, #5912C5)",
                                        fontSize: 24,
                                      }}
                                    />
                                  ) : (
                                    <RadioButtonUncheckedIcon
                                      sx={{
                                        color: "grayscale.400",
                                        fontSize: 24,
                                      }}
                                    />
                                  )}
                                </Box>

                                <Typography variant={"textSm" as any} color="grayscale.600">
                                  {opt.description}
                                </Typography>
                              </Box>
                            );
                          })}
                        </Box>
                      ) : (
                        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 1.5 }}>
                          {options.map((opt) => {
                            const selected = currentValue.includes(opt.value);
                            const Icon = opt.Icon;
                            return (
                              <Box
                                key={opt.value}
                                onClick={() => handleToggle(opt.value)}
                                sx={{
                                  flex: 1,
                                  maxWidth: { md: "calc((100% - 24px) / 3)" },
                                  border: selected ? "1px solid var(--Color-Primary-800, #312E81)" : "1px solid #E9E9EE",
                                  borderRadius: "12px",
                                  padding: "8px",
                                  bgcolor: selected ? "rgba(49,46,129,0.03)" : "common.white",
                                  position: "relative",
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 0.5,
                                  cursor: "pointer",
                                }}
                              >
                                <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <Box sx={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                      {opt.value === "SWIFT" ? (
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
                                      ) : (
                                        <Icon sx={{ fontSize: 24, color: "var(--Color-Primary-800, #312E81)" }} />
                                      )}
                                    </Box>
                                    <Typography variant={"textSmBold" as any} color="grayscale.900">
                                      {opt.label}
                                    </Typography>
                                  </Box>

                                  {selected ? (
                                    <CheckCircleIcon
                                      sx={{
                                        color: "var(--Color-Secondary-800, #5912C5)",
                                        fontSize: 24,
                                      }}
                                    />
                                  ) : (
                                    <RadioButtonUncheckedIcon
                                      sx={{
                                        color: "grayscale.400",
                                        fontSize: 24,
                                      }}
                                    />
                                  )}
                                </Box>

                                <Typography variant={"textSm" as any} color="grayscale.600">
                                  {opt.description}
                                </Typography>
                              </Box>
                            );
                          })}
                        </Box>
                      )}
                      {error && (
                        <Typography variant={"textSm" as any} color="error.main" sx={{ mt: 1 }}>
                          {error.message}
                        </Typography>
                      )}
                    </Box>
                  );
                }}
              />
            </Grid2>
          </Grid2>

          {((currency === "GBP" && paymentMethods.length > 0) || (currency === "EUR" && paymentMethods.length > 0)) && (
            <Grid2 container spacing={{ xs: 1.5, sm: 2, md: 2 }} sx={{ mt: { xs: 1.5, md: 2 } }}>
              <Grid2 size={{ xs: 0, md: 3 }}></Grid2>
              <Grid2 size={{ xs: 12, md: 9 }}>
                <Grid2 container spacing={{ xs: 1.5, md: 2 }}>
                  {currency === "GBP" && (
                    <>
                      <Grid2 size={{ xs: 12, md: 6 }}>
                        <RHFTextField
                          name="bankAccountHolderName"
                          label="Bank Account Holder Name"
                          placeholder="Enter bank account holder name"
                          required
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              minHeight: 44,
                              "& input": { padding: "10px 12px" },
                            },
                          }}
                        />
                      </Grid2>

                      <Grid2 size={{ xs: 12, md: 6 }}>
                        <RHFTextField
                          name="accountNumber"
                          label="Account Number"
                          placeholder="Enter account number"
                          required
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              minHeight: 44,
                              "& input": { padding: "10px 12px" },
                            },
                          }}
                        />
                      </Grid2>

                      <Grid2 size={{ xs: 12, md: 6 }}>
                        <RHFTextField
                          name="sortCode"
                          label="Sort Code"
                          placeholder="Enter sort code"
                          required
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              minHeight: 44,
                              "& input": { padding: "10px 12px" },
                            },
                          }}
                        />
                        <Box sx={{ mt: 1 }}>
                          <Typography variant="textLgMedium" color="grayscale.900">
                            THE BANK OF NEW YORK MELLON
                          </Typography>
                          <Typography variant={"textSm" as any} color="grayscale.600" sx={{ display: "block" }}>
                            Rue Montoyer 46 1000 BRUSSELS BE
                          </Typography>
                        </Box>
                      </Grid2>

                      <Grid2 size={{ xs: 12, md: 6 }}>
                        <RHFTextField
                          name="recepientReference"
                          label="Recipient Reference"
                          placeholder="Enter recipient reference"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              minHeight: 44,
                              "& input": { padding: "10px 12px" },
                            },
                          }}
                        />
                        <Box sx={{ mt: 1, display: "flex", alignItems: "flex-start", gap: 0.75 }}>
                          <InfoOutlinedIcon
                            sx={{
                              fontSize: 16,
                              color: "var(--Color-Grayscale-500, #565656)",
                              mt: 0.25,
                              flexShrink: 0,
                            }}
                          />
                          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                            <Typography variant={"textSm" as any} color="grayscale.800">
                              FASTER_PAYMENTS - Reference must not exceed 18 characters, and can contain alpha numeric values, space, comma, full stop and hyphen only.
                            </Typography>
                          </Box>
                        </Box>
                      </Grid2>
                    </>
                  )}

                  {currency === "EUR" && (
                    <>
                      {(paymentMethods.includes("SEPA") || paymentMethods.includes("SWIFT")) && (
                        <Grid2 size={{ xs: 12, md: 6 }}>
                          <RHFTextField
                            name="bankAccountHolderName"
                            label="Bank Account Holder Name"
                            placeholder="Enter bank account holder name"
                            required
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                minHeight: 44,
                                "& input": { padding: "10px 12px" },
                              },
                            }}
                          />
                        </Grid2>
                      )}

                      {paymentMethods.includes("SWIFT") && (
                        <Grid2 size={{ xs: 12, md: 6 }}>
                          <RHFTextField
                            name="beneficiaryAddress"
                            label="Beneficiary's   Address"
                            placeholder="Enter beneficiary's account address"
                            required
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                minHeight: 44,
                                "& input": { padding: "10px 12px" },
                              },
                            }}
                          />
                        </Grid2>
                      )}

                      {paymentMethods.includes("SWIFT") && (
                        <Grid2 size={{ xs: 12, md: 6 }}>
                          <RHFTextField
                            name="beneficiaryCity"
                            label="Beneficiary's  City"
                            placeholder="Enter beneficiary's Account city"
                            required
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                minHeight: 44,
                                "& input": { padding: "10px 12px" },
                              },
                            }}
                          />
                        </Grid2>
                      )}

                      {paymentMethods.includes("SWIFT") && (
                        <Grid2 size={{ xs: 12, md: 6 }}>
                          <RHFTextField
                            name="beneficiaryPostalCode"
                            label="Beneficiary's  Postal Code"
                            placeholder="Enter beneficiary's Account postal code"
                            required
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                minHeight: 44,
                                "& input": { padding: "10px 12px" },
                              },
                            }}
                          />
                        </Grid2>
                      )}

                      {paymentMethods.includes("SWIFT") && (
                        <Grid2 size={{ xs: 12, md: 6 }}>
                          <SearchableSelect
                            name="beneficiaryCountry"
                            label="Beneficiary's  Country"
                            options={eurFilteredCountries ?? []}
                            size="small"
                            placeholder="Select Country"
                            required
                            getOptionLabel={(c) => {
                              if (!c) return "";
                              if (typeof c === "string") return getCountryName(c);
                              return c?.name || c?.country || getCountryName(c?.isoCode ?? c?.alpha2) || "";
                            }}
                            isOptionEqualToValue={(o, v) => o?.isoCode === v?.isoCode}
                          />
                        </Grid2>
                      )}

                      {(paymentMethods.includes("SEPA") || paymentMethods.includes("SWIFT")) && (
                        <Grid2 size={{ xs: 12, md: 6 }}>
                          <RHFTextField
                            name="iban"
                            label="IBAN"
                            placeholder="Enter IBAN"
                            required
                            disabled={paymentMethods.includes("SWIFT") && !beneficiaryCountry && !bankCountry}
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                minHeight: 44,
                                "& input": { padding: "10px 12px" },
                              },
                            }}
                          />
                        </Grid2>
                      )}

                      {(paymentMethods.includes("SEPA") || paymentMethods.includes("SWIFT")) && (
                        <Grid2 size={{ xs: 12, md: 6 }}>
                          <RHFTextField
                            name="bicSwiftCode"
                            label="BIC/SWIFT Code"
                            placeholder="Enter BIC/SWIFT code"
                            required
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                minHeight: 44,
                                "& input": { padding: "10px 12px" },
                              },
                            }}
                          />
                          <Box sx={{ mt: 1 }}>
                            <Typography variant="textLgMedium"

                              color="grayscale.900"

                            >
                              THE BANK OF NEW YORK MELLON
                            </Typography>
                            <Typography variant={"textSm" as any} color="grayscale.600" sx={{ display: "block" }}>
                              Rue Montoyer 46 1000 BRUSSELS BE
                            </Typography>
                          </Box>
                        </Grid2>
                      )}

                      {(paymentMethods.includes("SEPA") || paymentMethods.includes("SWIFT")) && (
                        <Grid2 size={{ xs: 12, md: (paymentMethods.length === 1 && paymentMethods.includes("SWIFT")) ? 12 : 6 }}>
                          <RHFTextField
                            name="recepientReference"
                            label="Recipient Reference"
                            placeholder="Enter recipient reference"
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                minHeight: 44,
                                "& input": { padding: "10px 12px" },
                              },
                            }}
                          />
                          <Box sx={{ mt: 1, display: "flex", alignItems: "flex-start", gap: 0.75 }}>
                            <InfoOutlinedIcon
                              sx={{
                                fontSize: 16,
                                color: "var(--Color-Grayscale-500, #565656)",
                                mt: 0.25,
                                flexShrink: 0,
                              }}
                            />
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                              {paymentMethods.includes("SEPA") && (
                                <>
                                  <Typography variant={"textSm" as any} color="grayscale.800">
                                    SEPA - Reference must contain between 2 and 140 characters. SEPA reference field allows only special characters +-/?.:,(). It cannot consist of one and the same character listed in a row.
                                  </Typography>
                                  <Typography variant={"textSm" as any} color="grayscale.800">
                                    SEPA_INSTANT - Reference must contain between 2 and 140 characters. SEPA Instant reference field allows only special characters +-/?.:,(). It cannot consist of one and the same character listed in a row.
                                  </Typography>
                                </>
                              )}
                              {paymentMethods.includes("SWIFT") && (
                                <Typography variant={"textSm" as any} color="grayscale.800">
                                  SWIFT - Reference must not exceed 4 lines of 35 characters each
                                </Typography>
                              )}
                            </Box>
                          </Box>
                        </Grid2>
                      )}
                    </>
                  )}
                </Grid2>
              </Grid2>
            </Grid2>
          )}
        </>
      )}

      <Box
        sx={{
          display: "flex",
          flexDirection: { xxs: "column", sm: "row" },
          justifyContent: "flex-end",
          width: { xxs: "100%", sm: "auto" },
          gap: 2,
          mt: "16px",
        }}
      >
        <Button
          variant="outlined"
          onClick={() => {
            router.push(paths.beneficiary.base);
          }}
          sx={{
            width: { xxs: "100%", sm: "auto" },
            minWidth: { xxs: "100%", sm: 120 },
            borderColor: "grey.300",
            color: "text.primary",
          }}
        >
          Cancel
        </Button>

        <Button
          onClick={handleSubmit(onNext)}
          variant="contained"
          sx={{
            width: { xxs: "100%", sm: "auto" },
            minWidth: { xxs: "100%", sm: 120 },
          }}
        >
          Add Beneficiaries
        </Button>
      </Box>
    </Box>
  );
};

export default BeneficiaryDetails;