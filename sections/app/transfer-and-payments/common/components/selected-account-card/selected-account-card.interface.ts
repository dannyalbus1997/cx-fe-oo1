export type SelectedAccountCardType = "sender" | "receiver" | "beneficiary";

export interface SelectedAccountCardProps {
  account: any;
  onRemove: () => void;
  getFlagImage: (currencyCode: string) => any;
  getCurrencySymbol: (currencyCode: string) => string;
  getAccountValue?: (account: any, key: any) => any;
  accountType?: SelectedAccountCardType;
}


