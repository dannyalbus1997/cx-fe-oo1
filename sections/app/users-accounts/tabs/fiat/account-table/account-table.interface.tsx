export interface AccountTableRow {
  transactionId: string;
  transferType: string;
  accountNo: string;
  amount: string;
  status: string;
  compliancePerson: string;
  createdDate: string;
  closingBalance: string;
}

export interface AccountCard {
  id: string;
  currencyCode: string;
  internalAccountId: string;
  availableBalance: string;
  flag: any;
  isSelected?: boolean;
}
export interface AccountTableProps {
  selectedCard: AccountCard;
}
