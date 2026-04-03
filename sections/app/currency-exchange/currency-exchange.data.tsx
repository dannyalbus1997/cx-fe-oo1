export interface SelectOption {
  _id: string;
  label: string;
}

export const accountOptions: SelectOption[] = [
  { _id: "1", label: "Account 1" },
  { _id: "2", label: "Account 2" },
];

export const beneficiaryOptions: SelectOption[] = [
  { _id: "1", label: "Beneficiary 1" },
  { _id: "2", label: "Beneficiary 2" },
];

export const purposeOptions: SelectOption[] = [
  { _id: "1", label: "Business" },
  { _id: "2", label: "Personal" },
];

export const sourceOptions: SelectOption[] = [
  { _id: "1", label: "Salary" },
  { _id: "2", label: "Investment" },
];

export const defaultFormValues = {
  account: "",
  amount: "10.00",
  beneficiary: "",
  purpose: "",
  sourceOfFunds: "",
  description: "",
  document: null,
};

export const defaultExchangeRate = 100.0;
export const defaultFromCurrency = "GBP";
export const defaultToCurrency = "EUR";
