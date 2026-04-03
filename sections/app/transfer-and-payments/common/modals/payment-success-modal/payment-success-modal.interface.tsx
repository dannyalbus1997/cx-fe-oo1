export interface PaymentSuccessModalProps {
  open: boolean;
  onClose: () => void;
  isScheduled?: boolean;
  onViewListing: () => void;
  onMakeAnotherPayment: () => void;
  paymentType: "payout" | "transfer";
}


