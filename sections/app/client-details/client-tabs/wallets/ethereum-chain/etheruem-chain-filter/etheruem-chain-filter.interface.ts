export interface EthereumChainFilterFormValues {
    walletNetwork: { _id: string; label: string } | null;
    currency: { _id: string; label: string } | null;
    createdDate: Date | null;
    completedDate: Date | null;
}

export interface EtherumChainFilterProps {
    isDrawerOpen: boolean;
    onClose: () => void;
}

