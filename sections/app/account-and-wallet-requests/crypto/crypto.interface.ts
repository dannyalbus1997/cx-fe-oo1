export type CryptoStatusType = "Pending" | "Approved" | "Rejected";

// API status type (uppercase)
export type APICryptoStatusType = "PENDING" | "APPROVED" | "REJECTED";

export interface CryptoAccountDetails {
  walletAddress: string;
  network: string;
  serviceProvider: string;
}

export interface AllCryptoAccountsTableDataItem {
  id: number | string;
  requestId: string;
  clientName: string;
  network: string;
  cryptoStatus: CryptoStatusType;
  submittedOn: string;
  approvalRejectionDate: string;
  notes?: string;
  rejectionReason?: string;
  accountDetails?: CryptoAccountDetails;
  // Additional fields from API
  companyId?: string;
  requestedBy?: string;
  companyName?: string;
  currencyCode?: string;
  currencyType?: "FX" | "CRYPTO";
  country?: string;
}

export interface CryptoFilterValues {
  network?: string | null;
  submittedOn?: any;
  approvalRejectionDate?: any;
  status?: APICryptoStatusType;
  submittedOnFrom?: string;
  submittedOnTo?: string;
  approvalRejectionDateFrom?: string;
  approvalRejectionDateTo?: string;
}
