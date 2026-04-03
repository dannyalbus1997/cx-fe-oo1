export interface PaymentsListTableDataItem {
    id: number | string;
    name: string;
    fromAccount: {
        id?: string;
        friendlyName?: string | null;
        flag?: "UK" | "EU";
        iban?: string | null;
        bic?: string | null;
    };
   
    beneficiaryAccount: {
        id?: string;
        friendlyName?: string | null;
        flag?: "UK" | "EU";
        iban?: string | null;
        bic?: string | null;
    };
    paymentDetails: {
        amount?: string | number | null;
        currencyCode?: string | null;
    

    };
    transferMethod?: {
        id?: string;
        name?: string | null;
        slug?: string | null;
    } | null;
    paymentFrequency: string;
    effectivePeriod: {
        dateRange: string;
        frequencyDetails: string;
    };
    isActive: boolean;
    transferTime: string;
    transferMethodName?: string | null;
}

export interface FilterValues {
    paymentFrequency?: { label: string } | null;
    transferMethod?: { label: string } | null;
    active?: { label: string; value: boolean } | null;
}
export interface AccountCellAccount {
    iban?: string | null;
    bic?: string | null;
    flag?: "UK" | "EU";
}