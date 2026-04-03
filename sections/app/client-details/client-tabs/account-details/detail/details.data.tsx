export const TABS_ARRAY = [
  "Account Details",
  "Transaction Limits",
  "Transaction Fees",
  "Monthly Fees",
  "Download Statement",
  "Account Fee",
  "Debit",
  "Credit",
];

export interface AccountInfoItem {
  label: string;
  value: string;
}

export const ACCOUNT_INFO: AccountInfoItem[] = [
  { label: "Account Number", value: "AETA17082489" },
  { label: "Account Holder", value: "Johan Doe" },
  { label: "Iban", value: "10000996" },
  { label: "Sort Code", value: "N/A" },
  { label: "Swift / BIC", value: "29000996" },
  { label: "Service Provider", value: "Clear Junction" },
];
