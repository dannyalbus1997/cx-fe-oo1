export interface TronChainFilterProps {
    isDrawerOpen: boolean;
    onClose: () => void;
}
export interface TronChainFilterFormValues {
    walletNetwork: { _id: string; label: string } | null;
    currency: { _id: string; label: string } | null;
    createdDate: Date | null;
    completedDate: Date | null;
}
