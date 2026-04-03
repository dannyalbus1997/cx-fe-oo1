export interface AccountDetailsData {
  internalAccountId: string;
  friendlyName: string;
  iban: string;
  bic: string;
}

export interface AccountDetailItem {
  label: string;
  value: string;
}

export interface AccountDetailsProps {
  selectedCardId: string;
}
