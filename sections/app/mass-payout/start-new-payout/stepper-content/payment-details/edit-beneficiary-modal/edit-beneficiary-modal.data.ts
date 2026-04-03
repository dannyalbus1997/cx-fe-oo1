import type { ComponentType } from "react";
import { RHFTextField, SearchableSelect } from "@root/components";
import type { MassPayoutBeneficiaryRecord } from "../payment-details.interface";


export type SelectOption = { _id: string; label: string };

const getOptionLabel = (option: SelectOption) => option?.label ?? "";
const isOptionEqualToValue = (option: SelectOption, value: SelectOption) =>
  option?._id === value?._id;

export type EditBeneficiaryFormValues = {
  beneficiaryName: string;
  currency: SelectOption | null;
  paymentMethod: SelectOption | null;
  city: string;
  postCode: string;
  country: SelectOption | null;
  iban: string;
  swiftBicCode: string;
  beneficiaryReference: string;
  amount: string;
  address: string;
};

const EMPTY_FORM_VALUES: EditBeneficiaryFormValues = {
  beneficiaryName: "",
  currency: null,
  paymentMethod: null,
  city: "",
  postCode: "",
  country: null,
  iban: "",
  swiftBicCode: "",
  beneficiaryReference: "",
  amount: "",
  address: "",
};

export function getEditBeneficiaryFormValues(
  record: MassPayoutBeneficiaryRecord | null
): EditBeneficiaryFormValues {
  if (!record?.data) return EMPTY_FORM_VALUES;

  const d = record.data;
  const firstName = d["First Name"] ?? "";
  const lastName = d["Last Name"] ?? "";
  const beneficiaryName = [firstName, lastName].filter(Boolean).join(" ") || "";
  const currencyVal = d.Currency ?? "";
  const countryVal = d.Country ?? "";

  return {
    beneficiaryName,
    currency: currencyVal ? { _id: currencyVal, label: currencyVal } : null,
    paymentMethod: { _id: "SWIFT", label: "SWIFT" },
    city: d.City ?? "",
    postCode: d["Post Code"] ?? "",
    country: countryVal ? { _id: countryVal, label: countryVal } : null,
    iban: d.IBAN ?? "",
    swiftBicCode: d["SWIFT/BIC Code"] ?? "",
    beneficiaryReference: "", 
    amount: d.Amount ?? "",
    address: d.Address ?? "",
  };
}


export function getEditBeneficiaryDefaultValues(
  record: MassPayoutBeneficiaryRecord | null
) {
  const values = getEditBeneficiaryFormValues(record);
  return {
    ...values,
    paymentMethod: values.paymentMethod ?? undefined,
    currency: values.currency ?? undefined,
    country: values.country ?? undefined,
  };
}

export const CURRENCY_OPTIONS: SelectOption[] = [
  { _id: "GBP", label: "GBP" },
  { _id: "USD", label: "USD" },
  { _id: "EUR", label: "EUR" },
];

export const PAYMENT_METHOD_OPTIONS: SelectOption[] = [
  { _id: "SWIFT", label: "SWIFT" },
  { _id: "SEPA", label: "SEPA" },
  { _id: "ACH", label: "ACH" },
];

export const COUNTRY_OPTIONS: SelectOption[] = [
  { _id: "United Kingdom", label: "United Kingdom" },
  { _id: "GB", label: "GB" },
  { _id: "United States", label: "United States" },
  { _id: "Germany", label: "Germany" },
  { _id: "France", label: "France" },
];

export const OPTIONS_BY_KEY: Record<string, SelectOption[]> = {
  currency: CURRENCY_OPTIONS,
  paymentMethod: PAYMENT_METHOD_OPTIONS,
  country: COUNTRY_OPTIONS,
};

export type EditBeneficiaryGridSize =
  | { xs: number; md?: number }
  | { xxs: number; md?: number };

export type EditBeneficiaryFormFieldConfig = {
  id: number;
  gridSize: EditBeneficiaryGridSize;
  component: ComponentType<any>;
  componentProps: Record<string, any>;
};

export const EDIT_BENEFICIARY_FORM_FIELDS: EditBeneficiaryFormFieldConfig[] = [
  {
    id: 1,
    gridSize: { xs: 12, md: 4 },
    component: RHFTextField,
    componentProps: {
      name: "beneficiaryName",
      label: "Beneficiary Name",
      placeholder: "Enter beneficiary name",
      fullWidth: true,
      disabled: true,
    },
  },
  {
    id: 2,
    gridSize: { xxs: 12, md: 4 },
    component: SearchableSelect,
    componentProps: {
      name: "currency",
      label: "Currency",
      placeholder: "Select Currency",
      disabled: true,
      options: CURRENCY_OPTIONS,
      getOptionLabel,
      isOptionEqualToValue,
    },
  },
  {
    id: 3,
    gridSize: { xxs: 12, md: 4 },
    component: SearchableSelect,
    componentProps: {
      name: "paymentMethod",
      label: "Payment Method",
      placeholder: "Select Payment Method",
      disabled: true,
      options: PAYMENT_METHOD_OPTIONS,
      getOptionLabel,
      isOptionEqualToValue,
    },
  },
  {
    id: 4,
    gridSize: { xs: 12, md: 4 },
    component: RHFTextField,
    componentProps: {
      name: "city",
      label: "City",
      placeholder: "Enter city",
      fullWidth: true,
    },
  },
  {
    id: 5,
    gridSize: { xs: 12, md: 4 },
    component: RHFTextField,
    componentProps: {
      name: "postCode",
      label: "Post Code",
      placeholder: "Enter post code",
      fullWidth: true,
    },
  },
  {
    id: 6,
    gridSize: { xxs: 12, md: 4 },
    component: SearchableSelect,
    componentProps: {
      name: "country",
      label: "Country",
      placeholder: "Select Country",
      options: COUNTRY_OPTIONS,
      getOptionLabel,
      isOptionEqualToValue,
    },
  },
  {
    id: 7,
    gridSize: { xs: 12, md: 6 },
    component: RHFTextField,
    componentProps: {
      name: "iban",
      label: "IBAN",
      placeholder: "Enter IBAN",
      fullWidth: true,
    },
  },
  {
    id: 8,
    gridSize: { xs: 12, md: 6 },
    component: RHFTextField,
    componentProps: {
      name: "swiftBicCode",
      label: "SWIFT/BIC Code",
      placeholder: "Enter SWIFT/BIC Code",
      fullWidth: true,
    },
  },
  {
    id: 9,
    gridSize: { xs: 12, md: 6 },
    component: RHFTextField,
    componentProps: {
      name: "beneficiaryReference",
      label: "Beneficiary Reference",
      placeholder: "Enter beneficiary reference",
      fullWidth: true,
    },
  },
  {
    id: 10,
    gridSize: { xs: 12, md: 6 },
    component: RHFTextField,
    componentProps: {
      name: "amount",
      label: "Amount",
      placeholder: "Enter amount",
      fullWidth: true,
    },
  },
  {
    id: 11,
    gridSize: { xs: 12 },
    component: RHFTextField,
    componentProps: {
      name: "address",
      label: "Address",
      placeholder: "Enter address",
      fullWidth: true,
    },
  },
];
