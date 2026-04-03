export interface MonthlyTransactionsCardProps {
    companyId?: string | null;
    credits?: string;
    debits?: string;
    total?: string;
    currencyCode?: string;
    month?: string;
    onCurrencyChange?: (currency: string) => void;
    onMonthChange?: (month: string) => void;
    isLoading?: boolean;
}

export interface TransactionCardProps {
    label: string;
    amount: string;
    bgcolor: string;
    Icon: any;
}