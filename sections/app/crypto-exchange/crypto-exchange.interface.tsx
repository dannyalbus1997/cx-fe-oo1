export interface ExchangeOption {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
}

export interface FiatAccount {
  _id: string;
  label: string;
  accountNumber: string;
  type: string;
  currency: string;
  balance: string;
  flag?: string;
}

export interface CryptoWallet {
  _id: string;
  label: string;
  address: string;
  network: string;
  currency: string;
  balance?: string;
  icon?: string;
}

export interface PurposeOption {
  _id: string;
  label: string;
}

export interface UsageOption {
  _id: string;
  label: string;
}

export interface CryptoExchangeFormData {
  selectedOption: string;
  fiatAccount: any;
  amount: string;
  cryptoWallet: any;
  toCryptoWallet: any;
  purpose: any;
  usage: any;
}

