export interface Transaction {
  created: string;
  tranId: string;
  transferType: string;
  description: string;
  moneyIn: number | null;
  moneyOut: number | null;
  balance: number;
}

export interface StatementData {
  accountNumber: string;
  swift: string;
  currency: string;
  openingBalance: number;
  totalMoneyIn: number;
  totalMoneyOut: number;
  closingBalance: number;
  period: string;
}
