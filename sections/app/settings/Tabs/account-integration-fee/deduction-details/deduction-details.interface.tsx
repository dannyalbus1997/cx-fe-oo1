export interface DeductionDetailsDataI {
  id: number | string;
  avatar?: "";
  account: string;
  accountSubDetails?: string;
  currencyCode?: string;
  name: string;
  amount: string;
  deductionDate: string;
}

export interface DeductionDetailsColumnsProps {
  currentPage?: number;
  pageSize?: number;
}
