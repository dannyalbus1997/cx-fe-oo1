export interface Transaction {
  status: string;
  createdAt: string;
  transactionId: string;
  customer: string;
  beneficiary: string | null;
  amount: string;
  debitCredit: string;
  currency: string | null;
  transferType: string;
  completedAt: string | null;
  category: string | null;
  tagName: string | null;
}

export interface TransactionsCardProps {
  transactions?: Transaction[];
  isLoading?: boolean;
  onNavigateToAccountDetails?: () => void;
}

