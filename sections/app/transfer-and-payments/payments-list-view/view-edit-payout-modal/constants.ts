import type { PaymentFrequency } from "./view-edit-payout-modal.interface";

export const TRANSFER_METHOD_OPTIONS = [
    { _id: "1", label: "FPS" },
    { _id: "2", label: "CHAPS" },
    { _id: "3", label: "SWIFT" },
    { _id: "4", label: "SEPA" },
];

export const FREQUENCY_OPTIONS: { value: PaymentFrequency; label: string }[] = [
    { value: "Daily", label: "Daily" },
    { value: "Weekly", label: "Weekly" },
    { value: "Monthly", label: "Monthly" },
];

export const PROCESSING_FEE = 50;

