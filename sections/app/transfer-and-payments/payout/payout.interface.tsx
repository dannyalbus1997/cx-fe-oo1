import type { AccountOption } from "../transfer-and-payments.interface";
export type { AccountOption } from "../transfer-and-payments.interface";

export type PaymentFrequency = "Daily" | "Weekly" | "Monthly";


export interface PayoutFormValues {
  currency: string;
  fromAccount: AccountOption | null;
  beneficiaryAccount?: AccountOption | null;
  amount: string;
  transferMethod?: any;
  purpose?: any;
  reference: string;
  recurringPayment?: boolean;
  name?: string;
  paymentFrequency?: PaymentFrequency;
  startDate?: Date | null;
  endDate?: Date | null;
  startMonth?: Date | null;
  endMonth?: Date | null;
  transferTime?: Date | null;
  transactionDate?: Date | null;
  transferDays?: any;
  serviceProvider?: any;
}

export interface PayoutProps {
  onBack?: () => void;
}