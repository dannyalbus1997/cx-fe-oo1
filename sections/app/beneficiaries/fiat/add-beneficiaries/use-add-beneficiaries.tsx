import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSearchParams } from "next/navigation";
import dayjs from "dayjs";
import { Country } from "country-state-city";
import {
  useAddBeneficiaryMutation,
  useGetBeneficiaryByIdQuery,
  useValidateBeneficieriesMutation,
} from "@root/services/app/beneficiaries/beneficiaries-api";
import { useGetServiceProviderListQuery } from "@root/services/app/service-provider/service-provider-api";
import toast from "react-hot-toast";
import { getCountryAlpha2Code } from "@root/constants/countries";
import { normalizeIban, validateIbanByCountry } from "@root/constants/iban";

export type BeneficiaryFormData = {
  beneficiaryType: "corporate" | "individual" | "";
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string | null;
  companyName?: string;
  friendlyName?: string;
  currency?: string;
  bankCountry?: any;
  paymentMethod?: string[];
  paymentMethodSlugs?: string[];
  bankAccountHolderName?: string;
  accountNumber?: string;
  sortCode?: string;
  recepientReference?: string;
  beneficiaryAddress?: string;
  beneficiaryCity?: string;
  beneficiaryPostalCode?: string;
  beneficiaryPostCode?: string;
  beneficiaryCountry?: any;
  iban?: string;
  bicSwiftCode?: string;
  bankName?: string;
};

const formSchema = yup.object().shape({
  beneficiaryType: yup
    .string()
    .oneOf(["corporate", "individual"], "Please select beneficiary type")
    .required("Please select beneficiary type"),

  firstName: yup.string().when("beneficiaryType", {
    is: "individual",
    then: (schema) => schema.required("First name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  lastName: yup.string().when("beneficiaryType", {
    is: "individual",
    then: (schema) => schema.required("Last name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  dateOfBirth: yup
    .string()
    .nullable()
    .optional()
    .test("not-future-date", "Date of birth cannot be in the future", function (value) {
      if (!value) return true;
      const selectedDate = dayjs(value).startOf("day");
      const today = dayjs().startOf("day");
      return selectedDate.isValid() && !selectedDate.isAfter(today);
    }),

  companyName: yup.string().when("beneficiaryType", {
    is: "corporate",
    then: (schema) => schema.trim().required("Company name is required").min(1, "Company name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),

  friendlyName: yup.string().optional(),
  currency: yup.string().required("Currency is required"),
  bankCountry: yup.mixed().required("Country is required"),

  paymentMethod: yup.array().of(yup.string()).when("currency", {
    is: (val: string) => val === "EUR" || val === "GBP",
    then: (schema) => schema.min(1, "Select one method"),
    otherwise: (schema) => schema.notRequired(),
  }),

  bankAccountHolderName: yup.string().when(["currency", "paymentMethod"], {
    is: (currency: string, paymentMethod: string[]) =>
      (currency === "GBP") ||
      (currency === "EUR" && Array.isArray(paymentMethod) && (paymentMethod.includes("SEPA") || paymentMethod.includes("SWIFT"))),
    then: (schema) => schema.required("Bank account holder name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  accountNumber: yup.string().when(["currency", "paymentMethod"], {
    is: (currency: string) => currency === "GBP",
    then: (schema) =>
      schema
        .required("Account number is required")
        .matches(/^\d+$/, "Account number must contain only numbers"),
    otherwise: (schema) => schema.notRequired(),
  }),
  sortCode: yup.string().when(["currency", "paymentMethod"], {
    is: (currency: string) => currency === "GBP",
    then: (schema) =>
      schema
        .required("Sort code is required")
        .matches(/^\d+$/, "Sort code must contain only numbers"),
    otherwise: (schema) => schema.notRequired(),
  }),
  recepientReference: yup
    .string()
    .when(["currency", "paymentMethod"], {
      is: (currency: string, paymentMethod: string[]) =>
        Array.isArray(paymentMethod) && (
          (currency === "GBP" && paymentMethod.includes("FASTER_PAYMENTS")) ||
          (currency === "EUR" && paymentMethod.includes("SEPA")) ||
          (currency === "EUR" && paymentMethod.includes("SWIFT"))
        ),
      then: (schema) => {
        return schema.test("recipient-reference-validation", "Invalid recipient reference", function (value) {
          const { paymentMethod } = this.parent;
          if (!value) return true;
          const paymentMethods = Array.isArray(paymentMethod) ? paymentMethod : [];

          if (paymentMethods.includes("FASTER_PAYMENTS")) {
            if (value.length > 18) {
              return this.createError({ message: "Reference must not exceed 18 characters" });
            }
            if (!/^[a-zA-Z0-9\s,.\-]+$/.test(value)) {
              return this.createError({
                message: "Reference can only contain alphanumeric values, space, comma, full stop and hyphen",
              });
            }
          }

          if (paymentMethods.includes("SEPA")) {
            if (value.length < 2 || value.length > 140) {
              return this.createError({
                message: "Reference must contain between 2 and 140 characters",
              });
            }
            if (!/^[a-zA-Z0-9\s+\-/?.:,()]+$/.test(value)) {
              return this.createError({
                message: "SEPA reference allows only special characters +-/?.:,()",
              });
            }
            const chars = value.split("");
            if (chars.every((char) => char === chars[0])) {
              return this.createError({
                message: "Reference cannot consist of one and the same character listed in a row",
              });
            }
          }
          return true;
        });
      },
      otherwise: (schema) => schema.notRequired(),
    })
    .optional(),

  beneficiaryAddress: yup.string().when(["currency", "paymentMethod"], {
    is: (currency: string, paymentMethod: string[]) =>
      currency === "EUR" && Array.isArray(paymentMethod) && paymentMethod.includes("SWIFT"),
    then: (schema) => schema.required("Beneficiary's address is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  beneficiaryCity: yup.string().when(["currency", "paymentMethod"], {
    is: (currency: string, paymentMethod: string[]) =>
      Array.isArray(paymentMethod) && (
        (currency === "EUR" && paymentMethod.includes("SWIFT"))
      ),
    then: (schema) => schema.required("Beneficiary's city is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  beneficiaryPostalCode: yup.string().when(["currency", "paymentMethod"], {
    is: (currency: string, paymentMethod: string[]) =>
      currency === "EUR" && Array.isArray(paymentMethod) && paymentMethod.includes("SWIFT"),
    then: (schema) => schema.required("Beneficiary's postal code is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  beneficiaryPostCode: yup.string().when(["currency", "paymentMethod"], {
    is: () => false,
    then: (schema) => schema.required("Beneficiary's post code is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  beneficiaryCountry: yup.mixed().when(["currency", "paymentMethod"], {
    is: (currency: string, paymentMethod: string[]) =>
      Array.isArray(paymentMethod) && (
        (currency === "EUR" && paymentMethod.includes("SWIFT"))
      ),
    then: (schema) => schema.required("Beneficiary's country is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  iban: yup.string().when(["currency", "paymentMethod"], {
    is: (currency: string, paymentMethod: string[]) =>
      Array.isArray(paymentMethod) && (
        (currency === "EUR" && paymentMethod.includes("SWIFT")) ||
        (currency === "EUR" && paymentMethod.includes("SEPA"))
      ),
    then: (schema) =>
      schema
        .required("IBAN is required")
        .test("iban-format", "Invalid IBAN format", function (value) {
          if (!value) return true;

          const raw = normalizeIban(value);
          const { beneficiaryCountry, bankCountry } = this.parent as BeneficiaryFormData;
          const countryCodeForIban = getCountryAlpha2Code(bankCountry) || getCountryAlpha2Code(beneficiaryCountry);

          const error = validateIbanByCountry(raw, countryCodeForIban);
          if (error) {
            return this.createError({ message: error });
          }
          return true;
        }),
    otherwise: (schema) => schema.notRequired(),
  }),
  bicSwiftCode: yup.string().when(["currency", "paymentMethod"], {
    is: (currency: string, paymentMethod: string[]) =>
      Array.isArray(paymentMethod) && (
        (currency === "EUR" && paymentMethod.includes("SWIFT")) ||
        (currency === "EUR" && paymentMethod.includes("SEPA"))
      ),
    then: (schema) => schema.required("BIC/SWIFT code is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
}) as yup.ObjectSchema<BeneficiaryFormData>;

const VALIDATION_MESSAGE_MAP: Record<string, string> = {
  accountNumber_sortCode_mismatch:
    "Account number and sort code do not match. Please check and try again.",
  iban_invalid: "IBAN is invalid. Please check and try again.",
};

// Extract raw "Validation failed: [...]" items from an error, if present
function getValidationItemsFromError(error: any): any[] {
  const raw =
    error?.data?.message ??
    error?.data?.errors?.[0] ??
    error?.message ??
    null;
  if (!raw || typeof raw !== "string") return [];
  const prefix = "Validation failed: ";
  if (!raw.startsWith(prefix)) return [];
  try {
    const jsonStr = raw.slice(prefix.length).trim();
    const arr = JSON.parse(jsonStr);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

// Fallback validation error message (single string)
function getAddBeneficiaryErrorMessage(error: any): string {
  const raw =
    error?.data?.message ??
    error?.data?.errors?.[0] ??
    error?.message ??
    "Something went wrong. Please try again.";
  if (typeof raw !== "string") return String(raw);
  const items = getValidationItemsFromError(error);
  if (!items.length) return raw;
  const parts: string[] = [];
  const seenMessages = new Set<string>();
  for (const item of items) {
    const messages = item?.messages;
    if (messages && typeof messages === "object") {
      for (const [field, code] of Object.entries(messages)) {
        const mapped = VALIDATION_MESSAGE_MAP[code as string];
        const message = mapped || `${field}: ${code}`;
        if (!seenMessages.has(message)) {
          seenMessages.add(message);
          parts.push(message);
        }
      }
    }
  }
  return parts.length > 0 ? parts.join(" ") : raw;
}

function trimValue(value: unknown): unknown {
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) return value.map((entry) => (typeof entry === "string" ? entry.trim() : entry));
  return value;
}

/** Trim leading/trailing spaces from all string fields in the payload before sending */
function trimStringFieldsInPayload<T extends Record<string, unknown>>(payload: T): T {
  return Object.fromEntries(
    Object.entries(payload).map(([key, value]) => [key, trimValue(value)])
  ) as T;
}

const transformFormDataToApiPayload = (formData: BeneficiaryFormData, beneficiaryId?: string | null) => {
  const payload: any = {};

  if (beneficiaryId) {
    payload.beneficiaryId = beneficiaryId;
    payload.currencyCode = formData?.currency ?? "";
    payload.paymentMethodSlugs = (formData?.paymentMethodSlugs && formData.paymentMethodSlugs.length > 0)
      ? formData.paymentMethodSlugs
      : [];
  } else {
    payload.type = (formData?.beneficiaryType === "corporate" ? "corporate" : "individual").toUpperCase();
    payload.currencyCode = formData?.currency ?? "";
    payload.bankCountry = getCountryAlpha2Code(formData?.bankCountry);

    if (formData?.beneficiaryType === "individual") {
      payload.firstName = formData?.firstName ?? "";
      payload.lastName = formData?.lastName ?? "";
      payload.dob = formData?.dateOfBirth ?? undefined;
    }

    if (formData?.beneficiaryType === "corporate") {
      payload.companyName = formData?.companyName ?? "";
    }

    payload.friendlyName = formData?.friendlyName ?? undefined;
    payload.paymentMethodSlugs = (formData?.paymentMethodSlugs && formData.paymentMethodSlugs.length > 0)
      ? formData.paymentMethodSlugs
      : [];
  }

  if (formData?.beneficiaryCountry) {
    payload.beneficiaryCountry = getCountryAlpha2Code(formData.beneficiaryCountry);
  }

  const paymentMethods = Array.isArray(formData?.paymentMethod) ? formData.paymentMethod : [];

  payload.bankAccountHolderName = formData?.bankAccountHolderName
    ?? (!beneficiaryId && formData?.beneficiaryType === "individual" && formData?.firstName && formData?.lastName
      ? `${formData.firstName} ${formData.lastName}`
      : undefined)
    ?? (!beneficiaryId && formData?.beneficiaryType === "corporate" && formData?.companyName
      ? formData.companyName
      : undefined)
    ?? formData?.friendlyName
    ?? "";

  payload.accountNumber = formData?.accountNumber ?? undefined;
  payload.sortCode = formData?.sortCode ?? undefined;
  payload.iban = formData?.iban ?? undefined;
  payload.bicSwiftCode = formData?.bicSwiftCode ?? undefined;
  
  if (paymentMethods.includes("SWIFT")) {
    payload.bankAddress = formData?.beneficiaryAddress ?? undefined;
    payload.bankCity = formData?.beneficiaryCity ?? undefined;
    payload.bankPostCode =
      (formData?.currency === "EUR" ? formData?.beneficiaryPostalCode : formData?.beneficiaryPostCode)
      ?? (formData?.currency === "EUR" ? formData?.beneficiaryPostCode : formData?.beneficiaryPostalCode)
      ?? undefined;
    payload.bankCountry = getCountryAlpha2Code(formData?.bankCountry) || getCountryAlpha2Code(formData?.beneficiaryCountry) || undefined;
  }

  if (paymentMethods.includes("CHAPS")) {
    payload.bankCity = payload.bankCity ?? formData?.beneficiaryCity ?? undefined;
    payload.bankPostCode = payload.bankPostCode ?? formData?.beneficiaryPostCode ?? undefined;
    if (!payload.bankCountry) {
      payload.bankCountry = getCountryAlpha2Code(formData?.bankCountry) || getCountryAlpha2Code(formData?.beneficiaryCountry) || undefined;
    }
  }

  if (!payload.bankCountry) {
    const fallbackCountry = formData?.bankCountry ?? formData?.beneficiaryCountry;
    if (fallbackCountry) {
      payload.bankCountry = getCountryAlpha2Code(fallbackCountry);
    }
  }

  if (!payload.bankPostCode && (formData?.beneficiaryPostalCode ?? formData?.beneficiaryPostCode)) {
    payload.bankPostCode = formData?.beneficiaryPostalCode ?? formData?.beneficiaryPostCode ?? undefined;
  }

  payload.recepientReference =
    formData?.recepientReference
    ?? formData?.friendlyName
    ?? (!beneficiaryId && formData?.beneficiaryType === "individual" && formData?.firstName && formData?.lastName
      ? `${formData.firstName} ${formData.lastName}`
      : undefined)
    ?? (!beneficiaryId && formData?.beneficiaryType === "corporate" && formData?.companyName
      ? formData.companyName
      : undefined);

  payload.bankName = formData?.bankName ?? undefined;

  return trimStringFieldsInPayload(payload);
};

type ValidateBeneficiaryPayload = ReturnType<typeof transformFormDataToApiPayload>;

const buildValidatePayload = (form: BeneficiaryFormData): ValidateBeneficiaryPayload => {
  return transformFormDataToApiPayload(form, null);
};

export const useAddBeneficiaries = () => {
  const searchParams = useSearchParams();
  const beneficiaryId = searchParams?.get("beneficiaryId");
  const [activeStep, setActiveStep] = useState(0);
  const [isFormPrepopulated, setIsFormPrepopulated] = useState(false);

  const methods = useForm<BeneficiaryFormData>({
    resolver: yupResolver(formSchema) as any,
    defaultValues: {
      beneficiaryType: "individual",
      firstName: "",
      lastName: "",
      dateOfBirth: null,
      companyName: "",
      friendlyName: "",
      currency: "",
      bankCountry: null,
      paymentMethod: [],
      paymentMethodSlugs: [],
      bankAccountHolderName: "",
      accountNumber: "",
      sortCode: "",
      recepientReference: "",
      beneficiaryAddress: "",
      beneficiaryCity: "",
      beneficiaryPostalCode: "",
      beneficiaryPostCode: "",
      beneficiaryCountry: null,
      iban: "",
      bicSwiftCode: "",
    },
    mode: "onChange",
    shouldUnregister: false,
  });

  const { data: beneficiaryData, isLoading: isLoadingBeneficiary } = useGetBeneficiaryByIdQuery(
    beneficiaryId ? { params: { beneficiaryId } } : { params: { beneficiaryId: "" } },
    { skip: !beneficiaryId }
  );

  const { data: serviceProviderResponse } = useGetServiceProviderListQuery();
  const serviceProviders = useMemo(() => {
    return serviceProviderResponse?.data ?? [];
  }, [serviceProviderResponse?.data]);

  const mapPaymentMethodNameToApiName = (uiName: string): string => {
    return uiName;
  };

  const getPaymentMethodSlugs = (
    paymentMethods: string[],
    currency: string
  ): string[] => {
    if (!paymentMethods?.length || !currency) return [];

    const slugsSet = new Set<string>();

    for (const provider of serviceProviders) {
      const currencyData = provider?.payments?.find(
        (p: any) => p?.code === currency
      );

      if (!currencyData?.paymentMethods) continue;

      for (const selectedMethod of paymentMethods) {
        const apiMethodName =
          mapPaymentMethodNameToApiName(selectedMethod);

        const match = currencyData.paymentMethods.find(
          (pm: any) => pm?.name === apiMethodName
        );

        if (match) {
          const slug = match.slug ?? `${match.name}_${currency}`;
          if (slug) slugsSet.add(slug);
        }
      }
    }

    return [...slugsSet];
  };

  const currency = methods.watch("currency");
  const paymentMethods = methods.watch("paymentMethod");
  const beneficiaryCountry = methods.watch("beneficiaryCountry");
  const bankCountry = methods.watch("bankCountry");

  // When bank country or beneficiary country is selected, set IBAN first two letters to that country code
  useEffect(() => {
    const alpha2 = getCountryAlpha2Code(bankCountry) || getCountryAlpha2Code(beneficiaryCountry);
    if (!alpha2 || alpha2.length !== 2) return;

    const usesIban =
      (currency === "EUR" || currency === "GBP") &&
      Array.isArray(paymentMethods) &&
      (paymentMethods.includes("SWIFT") || paymentMethods.includes("SEPA"));
    if (!usesIban) return;

    const currentIban = methods.getValues("iban") ?? "";
    const raw = normalizeIban(currentIban);
    const newPrefix = alpha2.toUpperCase();
    if (raw.length === 0) {
      methods.setValue("iban", newPrefix);
    } else if (!raw.startsWith(newPrefix)) {
      methods.setValue("iban", newPrefix + raw.slice(2));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bankCountry, beneficiaryCountry]);

  useEffect(() => {
    if (!currency || isFormPrepopulated) return;

    methods.setValue("paymentMethod", []);
    methods.setValue("paymentMethodSlugs", []);
    methods.setValue("bankAccountHolderName", "");
    methods.setValue("accountNumber", "");
    methods.setValue("sortCode", "");
    methods.setValue("recepientReference", "");
    methods.setValue("beneficiaryAddress", "");
    methods.setValue("beneficiaryCity", "");
    methods.setValue("beneficiaryPostalCode", "");
    methods.setValue("beneficiaryPostCode", "");
    methods.setValue("beneficiaryCountry", null);
    methods.setValue("iban", "");
    methods.setValue("bicSwiftCode", "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency]);

  useEffect(() => {
    const slugs = (currency && paymentMethods && Array.isArray(paymentMethods) && paymentMethods.length > 0)
      ? getPaymentMethodSlugs(paymentMethods, currency)
      : [];
    methods.setValue("paymentMethodSlugs", slugs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency, paymentMethods, serviceProviders]);

  useEffect(() => {
    if (beneficiaryData && !isFormPrepopulated && !isLoadingBeneficiary) {
      const { setValue } = methods;

      const type = beneficiaryData?.type ?? beneficiaryData?.beneficiaryType;
      if (type) {
        setValue("beneficiaryType", type.toLowerCase() as "individual" | "corporate");
      }

      if (type?.toLowerCase() === "individual") {
        if (beneficiaryData?.firstName) setValue("firstName", beneficiaryData.firstName);
        if (beneficiaryData?.lastName) setValue("lastName", beneficiaryData.lastName);
        if (beneficiaryData?.dob || beneficiaryData?.dateOfBirth) {
          setValue("dateOfBirth", beneficiaryData?.dob ?? beneficiaryData?.dateOfBirth ?? null);
        }
      }

      if (type?.toLowerCase() === "corporate" && beneficiaryData?.companyName) {
        setValue("companyName", beneficiaryData.companyName);
      }

      if (beneficiaryData?.friendlyName) {
        setValue("friendlyName", beneficiaryData.friendlyName);
      }

      if (!beneficiaryId) {
        const beneficiaryAccounts = beneficiaryData?.beneficiaryAccounts ?? [];
        const primaryAccount = beneficiaryAccounts[0] ?? {};
        const currencyValue = primaryAccount?.currencyCode ?? beneficiaryData?.currency ?? beneficiaryData?.currencyCode;
        if (currencyValue) {
          const currency = Array.isArray(currencyValue) ? currencyValue[0] : currencyValue;
          if (currency) setValue("currency", currency);
        }
      }

      if (beneficiaryData?.country) {
        const countryName = typeof beneficiaryData.country === "string"
          ? beneficiaryData.country
          : (beneficiaryData.country && typeof beneficiaryData.country === "object" && ("name" in beneficiaryData.country || "country" in beneficiaryData.country))
            ? ((beneficiaryData.country as any)?.name ?? (beneficiaryData.country as any)?.country ?? "")
            : "";

        if (countryName) {
          const allCountries = Country.getAllCountries();
          const matchingCountry = allCountries.find(
            (c) =>
              c.name === countryName ||
              c.name.toLowerCase() === countryName.toLowerCase() ||
              c.isoCode === countryName
          );

          setValue("bankCountry", matchingCountry ?? countryName);
        }
      }

      if (!beneficiaryId) {
        const paymentMethods = beneficiaryData?.paymentMethods ?? beneficiaryData?.transferMethods ?? [];
        if (Array.isArray(paymentMethods) && paymentMethods.length > 0) {
          setValue("paymentMethod", paymentMethods);
        }
      }

      setIsFormPrepopulated(true);
    }
  }, [beneficiaryData, isFormPrepopulated, isLoadingBeneficiary, methods, beneficiaryId]);

  const [addBeneficiaryTrigger, addBeneficiaryResult] = useAddBeneficiaryMutation();
  const isSubmitting = addBeneficiaryResult.isLoading;

  const [validateBeneficiariesTrigger] = useValidateBeneficieriesMutation();

  const handleNext = async () => {
    if (activeStep === 0) {
      const formValues = methods.getValues();
      const fieldsToValidate: (keyof BeneficiaryFormData)[] = [
        "beneficiaryType",
        "currency",
        "bankCountry",
      ];

      if (formValues.beneficiaryType === "individual") {
        fieldsToValidate.push("firstName", "lastName", "dateOfBirth");
      } else if (formValues.beneficiaryType === "corporate") {
        fieldsToValidate.push("companyName");
      }

      if (formValues.currency === "EUR" || formValues.currency === "GBP") {
        fieldsToValidate.push("paymentMethod");

        const paymentMethods = Array.isArray(formValues.paymentMethod) ? formValues.paymentMethod : [];

        if (formValues.currency === "GBP") {
          fieldsToValidate.push(
            "bankAccountHolderName",
            "accountNumber",
            "sortCode",
            "recepientReference"
          );
        }
        if (paymentMethods.includes("SWIFT") && formValues.currency === "EUR") {
          fieldsToValidate.push(
            "bankAccountHolderName",
            "beneficiaryAddress",
            "beneficiaryCity",
            "beneficiaryPostalCode",
            "beneficiaryCountry",
            "iban",
            "bicSwiftCode",
            "recepientReference"
          );
        }
        if (paymentMethods.includes("SEPA")) {
          fieldsToValidate.push(
            "bankAccountHolderName",
            "iban",
            "bicSwiftCode",
            "recepientReference"
          );
        }
      }

      const isValid = await methods.trigger(fieldsToValidate);
      if (!isValid) {
        toast.error("Please fix the errors before continuing.");
        return;
      }

      const validatedFormValues = methods.getValues();
      const validatedPaymentMethods = Array.isArray(validatedFormValues.paymentMethod)
        ? validatedFormValues.paymentMethod
        : [];

      const requiresIbanValidation =
        (validatedFormValues.currency === "EUR" || validatedFormValues.currency === "GBP") &&
        validatedPaymentMethods.some((m) => m === "SWIFT" || m === "SEPA") &&
        !!validatedFormValues.iban;

      if (requiresIbanValidation) {
        try {
          const payload = buildValidatePayload(validatedFormValues);
          const response: any = await validateBeneficiariesTrigger(payload).unwrap();

          const resultSet = response?.data?.beneficiaryValidationResultSet ?? [];
          const isIbanValid =
            Array.isArray(resultSet) && resultSet.some((item: any) => item?.valid === true);

          if (!isIbanValid) {
            const firstMessages = resultSet && resultSet[0]?.messages;
            const messageFromApi =
              (firstMessages && (firstMessages.iban || firstMessages.message)) ||
              "IBAN is not valid for the selected country. Please check and try again.";

            methods.setError("iban", {
              type: "manual",
              message: messageFromApi,
            });
            toast.error(messageFromApi);
            return;
          }
        } catch (error: any) {
          // When IBAN validation fails on the backend, we may get:
          // Validation failed: [{"paymentType":"SWIFT","messages":{"iban":"iban_invalid"},"valid":false}, ...]
          const items = getValidationItemsFromError(error);

          if (items.length > 0) {
            // Show a separate toast per failing payment type / field
            items.forEach((item) => {
              const paymentType = item?.paymentType || "UNKNOWN";
              const messages = item?.messages && typeof item.messages === "object" ? item.messages : {};
              const fields = Object.entries(messages as Record<string, any>);

              if (fields.length === 0) {
                toast.error(
                  `(${paymentType}) validation failed ${JSON.stringify(item)}`
                );
                return;
              }

              fields.forEach(([field]) => {
                toast.error(
                  `(${paymentType}, ${field} failed) ${JSON.stringify(item)}`
                );
              });
            });

            methods.setError("iban", {
              type: "manual",
              message: "IBAN validation failed. Please review the errors.",
            });
            return;
          }

          const apiMessage =
            getAddBeneficiaryErrorMessage(error) ||
            "Unable to validate IBAN. Please try again.";

          methods.setError("iban", {
            type: "manual",
            message: apiMessage,
          });
          toast.error(apiMessage);
          return;
        }
      }

      setActiveStep((prevActiveStep) => prevActiveStep + 1);
      return;
    }

    if (activeStep === 1) {
      const formValues = methods.getValues();
      const fieldsToValidateStep1: (keyof BeneficiaryFormData)[] = [
        "currency",
        "paymentMethod",
        "bankAccountHolderName",
      ];
      if (formValues.currency === "EUR" || formValues.currency === "GBP") {
        const paymentMethods = Array.isArray(formValues.paymentMethod) ? formValues.paymentMethod : [];
        if (formValues.currency === "GBP") {
          fieldsToValidateStep1.push("accountNumber", "sortCode", "recepientReference");
        }
        if (paymentMethods.includes("SWIFT") && formValues.currency === "EUR") {
          fieldsToValidateStep1.push(
            "beneficiaryAddress",
            "beneficiaryCity",
            "beneficiaryPostalCode",
            "beneficiaryCountry",
            "iban",
            "bicSwiftCode",
            "recepientReference"
          );
        }
        if (paymentMethods.includes("SEPA")) {
          fieldsToValidateStep1.push("iban", "bicSwiftCode", "recepientReference");
        }
      }
      const isValidStep1 = await methods.trigger(fieldsToValidateStep1);
      if (!isValidStep1) {
        toast.error("Please fix the errors before continuing.");
        return;
      }

      try {
        const currentFormValues = methods.getValues();

        if ((!currentFormValues.paymentMethodSlugs || currentFormValues.paymentMethodSlugs.length === 0) &&
          currentFormValues.paymentMethod &&
          Array.isArray(currentFormValues.paymentMethod) &&
          currentFormValues.paymentMethod.length > 0 &&
          currentFormValues.currency) {
          const recalculatedSlugs = getPaymentMethodSlugs(currentFormValues.paymentMethod, currentFormValues.currency);
          currentFormValues.paymentMethodSlugs = recalculatedSlugs;
          methods.setValue('paymentMethodSlugs', recalculatedSlugs);
        }

        const apiPayload = transformFormDataToApiPayload(currentFormValues, beneficiaryId);
        await addBeneficiaryTrigger(apiPayload).unwrap();
        toast.success(beneficiaryId ? "Account added successfully." : "Beneficiary added successfully.");
        setActiveStep(2);
      } catch (error: any) {
        toast.error(getAddBeneficiaryErrorMessage(error));
      }
      return;
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const goToStep = (step: number) => {
    setActiveStep(step);
  };

  const handleMakePayment = async () => { };

  const handleClose = () => { };

  return {
    activeStep,
    handleNext,
    handleBack,
    goToStep,
    methods,
    isSubmitting,
    handleMakePayment,
    handleClose,
    beneficiaryId,
  };
};