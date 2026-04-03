import type { AccountDetailsData, AccountDetailItem } from "./account-details.interface";

export const mapAccountDetails = (accountData: AccountDetailsData | undefined): AccountDetailItem[] => {
  if (!accountData) return [];
  return [
    {
      label: "Account Number",
      value: accountData.internalAccountId || "-",
    },
    {
      label: "Account Holder",
      value: accountData.friendlyName || "-",
    },
    {
      label: "Iban",
      value: accountData.iban || "-",
    },
    {
      label: "Swift / BIC",
      value: accountData.bic || "-",
    },
  ];
};