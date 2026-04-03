export type AccountStatusType = "Pending" | "Approved" | "Rejected";

// API status type (uppercase)
export type APIAccountStatusType = "PENDING" | "APPROVED" | "REJECTED";

export interface AccountDetails {
  accountNumber: string;
  iban: string;
  swiftBic: string;
  sortCode: string;
  serviceProvider: string;
}

export interface AllFiatAccountsTableDataItem {
  id: number | string;
  requestId: string;
  clientName: string;
  currency: string;
  accountStatus: AccountStatusType;
  submittedOn: string;
  approvalRejectionDate: string;
  notes?: string;
  rejectionReason?: string;
  accountDetails?: AccountDetails;
  // Additional fields from API
  clientId?: string;
  companyId?: string;
  requestedBy?: string;
  companyName?: string;
  currencyCode?: string;
  currencyType?: "FX" | "CRYPTO";
  country?: string;
}

export interface FilterValues {
  currency?: string | null;
  currencyCode?: string | null;
  submittedOn?: any;
  approvalRejectionDate?: any;
  applicationStatus?: string;
  status?: APIAccountStatusType;
  submittedOnFrom?: string;
  submittedOnTo?: string;
  approvalRejectionDateFrom?: string;
  approvalRejectionDateTo?: string;
}
