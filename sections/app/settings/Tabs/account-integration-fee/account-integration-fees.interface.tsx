export interface AccountIntegrationFeeData {
  id: number | string;
  name: string;
  createdAt: string;
  deductedAccountsCount: number;
  isActive: boolean;
}

export interface AccountIntegrationsFeesColumnsProps {
  handleStatusToggle: (id: number | string, checked: boolean) => void;
  handleView: (accountIntegrationFee: AccountIntegrationFeeData) => void;
  handleEdit: (accountIntegrationFee: AccountIntegrationFeeData) => void;
  currentPage?: number;
  pageSize?: number;
}

export interface AddFeePlanProps {
  mode?: "add" | "edit" | "view";
}

export interface UseAddFeePlanProps {
  mode?: "add" | "edit" | "view";
}