import type { AccountOption } from "../transfer-and-payments.interface";

export interface TransferFormValues {
  currency: string;
  fromAccount: AccountOption | null;
  receiverAccount: AccountOption | null;
  amount: string;
  reference: string;
}

export interface TransferProps {
  onBack?: () => void;
}


