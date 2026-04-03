export interface AccountTableParams {
  accountId: string | undefined;
  search: string | undefined;
  limit: number;
  offset: number;
  status?: string | undefined;
  transferDirection?: string | undefined;
  dateFrom?: string | undefined;
  dateTo?: string | undefined;
}

export interface UseAccountTableFiltersProps {
  setParams: React.Dispatch<React.SetStateAction<AccountTableParams>>;
  params: AccountTableParams;
  handleCloseDrawer: () => void;
}

export interface AccountTableFiltersProps {
  isDrawerOpen: boolean;
  handleCloseDrawer: () => void;
  setParams: React.Dispatch<React.SetStateAction<AccountTableParams>>;
  params: AccountTableParams;
}

