import type { UseFormSetValue } from "react-hook-form";
import type { PaymentFrequency } from "../../common/modals/payment-overview-modal";
import type { PayoutFormValues } from "../payout.interface";

export interface RecurringPaymentProps {
    paymentType?: "payout" | "transfer";
    recurringPayment?: boolean;
    paymentFrequency: PaymentFrequency;
    setValue: UseFormSetValue<PayoutFormValues>;
}
