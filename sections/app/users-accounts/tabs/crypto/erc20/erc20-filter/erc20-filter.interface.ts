export interface EthereumChainFilterFormValues {
    status: { _id: string; label: string } | null;
    transactionDirection: { _id: string; label: string } | null;
    createdDate: Date | null;
}

export interface EtherumChainFilterProps {
    isDrawerOpen: boolean;
    onClose: () => void;
}

