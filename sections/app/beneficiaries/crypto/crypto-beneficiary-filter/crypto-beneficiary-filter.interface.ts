export interface CryptoBeneficiaryFilterFormValues {
    beneficiaryName: string;
    coin: { _id: string; label: string } | null;
    network: { _id: string; label: string } | null;
    createdAt: Date | null;
}

export interface CryptoBeneficiaryFilterProps {
    isDrawerOpen: boolean;
    onClose: () => void;
    onApply: (values: CryptoBeneficiaryFilterFormValues) => void;
    onReset: () => void;
}
