export interface AccountOption {
  id: string;
  label: string;
  iban: string;
  bic: string;
  accountNumber: string;
  balance: string;
  currency: string;
  flag: "UK" | "EU";
  name?: string;
  serviceProvider?: {
    id: string;
    name: string;
    code: string;
  };
}


