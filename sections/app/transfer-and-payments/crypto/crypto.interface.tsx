import type { AccountOption } from "../transfer-and-payments.interface";

export interface CryptoFormValues {
  fromWallet: AccountOption | null;
  beneficiaryWallet: AccountOption | null;
  amount: string;
  description: string;
}

export interface CryptoProps {
  onBack?: () => void;
}


