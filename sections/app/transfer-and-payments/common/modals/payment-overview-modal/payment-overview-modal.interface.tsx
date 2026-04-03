import type { PayoutFormValues } from "../../../payout/payout.interface";
import type { TransferFormValues } from "../../../transfer/transfer.interface";

export type PaymentFrequency = "Daily" | "Weekly" | "Monthly";
export type PaymentOverviewFormValues = PayoutFormValues | TransferFormValues;

export interface PaymentOverviewModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  formValues: PaymentOverviewFormValues;
  recurringPayment?: boolean;
  paymentFrequency: PaymentFrequency;
  currency?: string;
  transferAmount: number;
  processingFee: number;
  totalAmount: number;
  paymentType: "payout" | "transfer";
  isPayoutLoading?: boolean;
  isTransferLoading?: boolean;
}


