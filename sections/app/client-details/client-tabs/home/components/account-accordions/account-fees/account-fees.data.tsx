export const tabsArray = ["SWIFT", "SEPA", "Faster Payments", "CHAPS Intl"];

export interface FeeField {
    name: string;
    label: string;
    value?: number;
}

export interface OfferLetter {
    id: string;
    created: string;
    status: "Signed" | "Unsigned";
    signed: string | null;
}

export interface PaymentTypeData {
    incomingFees: FeeField[];
    outgoingFees: FeeField[];
    otherFees: FeeField[];
    exchangeFees: FeeField[];
    offerLetters: OfferLetter[];
}

export const PAYMENT_TYPE_TO_API_KEY: Record<string, string> = {
    SWIFT: "SWIFT_EUR",
    SEPA: "SEPA_EUR",
    "Faster Payments": "FASTER_PAYMENTS_GBP",
    "CHAPS Intl": "CHAPS_INTL",
};


export const getInitialPaymentTypesData = (): Record<string, PaymentTypeData> => ({
    SWIFT: {
        incomingFees: [
            { name: "baseFee", label: "Base Fee", value: 0 },
            { name: "percentageFee", label: "Percentage Fee", value: 0 },
            { name: "minimumFee", label: "Minimum Fee", value: 0 },
            { name: "maximumFee", label: "Maximum Fee", value: 0 },
        ],
        outgoingFees: [
            { name: "baseFee", label: "Base Fee", value: 0 },
            { name: "percentageFee", label: "Percentage Fee", value: 0 },
            { name: "minimumFee", label: "Minimum Fee", value: 0 },
            { name: "maximumFee", label: "Maximum Fee", value: 0 },
        ],
        otherFees: [
            { name: "monthlyFee", label: "Monthly Fee", value: 0 },
            { name: "integrationFee", label: "Integration Fee", value: 0 },
            { name: "minimumBalanceLimit", label: "Minimum Balance Limit", value: 0 },
            { name: "minimumBalanceFeePerDay", label: "Minimum Balance Fee Per Day", value: 0 },
        ],
        exchangeFees: [
            { name: "fxExchange", label: "FX Exchange", value: 0 },
            { name: "cryptoExchange", label: "Crypto Exchange", value: 0 },
        ],
        offerLetters: [
            {
                id: "1",
                created: "2025-11-27T10:46:00",
                status: "Signed" as const,
                signed: "2025-11-27T10:46:00",
            },
            {
                id: "2",
                created: "2025-11-27T10:46:00",
                status: "Unsigned" as const,
                signed: null,
            },
            {
                id: "3",
                created: "2025-11-27T10:46:00",
                status: "Unsigned" as const,
                signed: null,
            },
        ],
    },
    SEPA: {
        incomingFees: [
            { name: "baseFee", label: "Base Fee", value: 0 },
            { name: "percentageFee", label: "Percentage Fee", value: 0 },
            { name: "minimumFee", label: "Minimum Fee", value: 0 },
            { name: "maximumFee", label: "Maximum Fee", value: 0 },
        ],
        outgoingFees: [
            { name: "baseFee", label: "Base Fee", value: 0 },
            { name: "percentageFee", label: "Percentage Fee", value: 0 },
            { name: "minimumFee", label: "Minimum Fee", value: 0 },
            { name: "maximumFee", label: "Maximum Fee", value: 0 },
        ],
        otherFees: [
            { name: "monthlyFee", label: "Monthly Fee", value: 0 },
            { name: "integrationFee", label: "Integration Fee", value: 0 },
            { name: "minimumBalanceLimit", label: "Minimum Balance Limit", value: 0 },
            { name: "minimumBalanceFeePerDay", label: "Minimum Balance Fee Per Day", value: 0 },
        ],
        exchangeFees: [
            { name: "fxExchange", label: "FX Exchange", value: 0 },
            { name: "cryptoExchange", label: "Crypto Exchange", value: 0 },
        ],
        offerLetters: [],
    },
    "Faster Payments": {
        incomingFees: [
            { name: "baseFee", label: "Base Fee", value: 0 },
            { name: "percentageFee", label: "Percentage Fee", value: 0 },
            { name: "minimumFee", label: "Minimum Fee", value: 0 },
            { name: "maximumFee", label: "Maximum Fee", value: 0 },
        ],
        outgoingFees: [
            { name: "baseFee", label: "Base Fee", value: 0 },
            { name: "percentageFee", label: "Percentage Fee", value: 0 },
            { name: "minimumFee", label: "Minimum Fee", value: 0 },
            { name: "maximumFee", label: "Maximum Fee", value: 0 },
        ],
        otherFees: [
            { name: "monthlyFee", label: "Monthly Fee", value: 0 },
            { name: "integrationFee", label: "Integration Fee", value: 0 },
            { name: "minimumBalanceLimit", label: "Minimum Balance Limit", value: 0 },
            { name: "minimumBalanceFeePerDay", label: "Minimum Balance Fee Per Day", value: 0 },
        ],
        exchangeFees: [
            { name: "fxExchange", label: "FX Exchange", value: 0 },
            { name: "cryptoExchange", label: "Crypto Exchange", value: 0 },
        ],
        offerLetters: [],
    },
    "CHAPS Intl": {
        incomingFees: [
            { name: "baseFee", label: "Base Fee", value: 0 },
            { name: "percentageFee", label: "Percentage Fee", value: 0 },
            { name: "minimumFee", label: "Minimum Fee", value: 0 },
            { name: "maximumFee", label: "Maximum Fee", value: 0 },
        ],
        outgoingFees: [
            { name: "baseFee", label: "Base Fee", value: 0 },
            { name: "percentageFee", label: "Percentage Fee", value: 0 },
            { name: "minimumFee", label: "Minimum Fee", value: 0 },
            { name: "maximumFee", label: "Maximum Fee", value: 0 },
        ],
        otherFees: [
            { name: "monthlyFee", label: "Monthly Fee", value: 0 },
            { name: "integrationFee", label: "Integration Fee", value: 0 },
            { name: "minimumBalanceLimit", label: "Minimum Balance Limit", value: 0 },
            { name: "minimumBalanceFeePerDay", label: "Minimum Balance Fee Per Day", value: 0 },
        ],
        exchangeFees: [
            { name: "fxExchange", label: "FX Exchange", value: 0 },
            { name: "cryptoExchange", label: "Crypto Exchange", value: 0 },
        ],
        offerLetters: [],
    },
});