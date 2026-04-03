interface FeeField {
    name: string;
    label: string;
    value?: number;
}

interface OfferLetter {
    id: string;
    created: string;
    status: "Signed" | "Unsigned";
    signed: string | null;
}

interface PaymentTypeData {
    incomingFees: FeeField[];
    outgoingFees: FeeField[];
    otherFees: FeeField[];
    exchangeFees: FeeField[];
    offerLetters: OfferLetter[];
}

export interface FasterPaymentProps {
    data: PaymentTypeData;
    onFeeChange: (section: string, fieldName: string, value: number | undefined) => void;
    onCreateOfferLetter: () => void;
    onEnabledChange?: (enabled: boolean) => void;
    enabled?: boolean;
    onRegisterResetCallback?: (callback: () => void) => void;
}