export interface Account {
  id?: string;
  value?: string;
  accountNumber?: string;
  name?: string;
  label?: string;
  displayName?: string;
  type?: string;
  currency?: string;
}

export interface PeriodOption {
  value: string;
  label: string;
  icon: any;
}

export interface StatementFormValues {
  startDate: Date | null;
  endDate: Date | null;
}

export interface StatementParams {
  account: string;
  period?: string;
  startDate?: string;
  endDate?: string;
}
