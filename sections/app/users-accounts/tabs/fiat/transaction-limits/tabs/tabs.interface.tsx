export interface TransactionLimit {
    id: string;
    value: number;
    limitType: string;
    currencyCode?: string;
}
export interface TabsProps {
    limits: Array<Pick<TransactionLimit, "id" | "value" | "limitType">>;
    isLoading: boolean;
    selectedCard: any;
    isAccountsLoading: boolean;
  }