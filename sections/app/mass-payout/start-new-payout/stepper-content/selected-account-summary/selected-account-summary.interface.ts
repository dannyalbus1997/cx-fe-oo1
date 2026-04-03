export interface SelectedAccountSummaryData {
  accountLabel: string;
  accountNumber: string;
  paymentMethod: string;
  balance: string;
}

export interface SelectedAccountSummaryProps {
  data: SelectedAccountSummaryData | null;
}
