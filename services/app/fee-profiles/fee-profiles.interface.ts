export interface FeeStructure {
  maxFee: number;
  minFee: number;
  baseFee: number;
  percentage: number;
}

export interface TransactionTypeFeesStructure {
  incoming: FeeStructure;
  outgoing: FeeStructure;
}

export interface TransactionFees {
  SEPA_EUR?: TransactionTypeFeesStructure;
  SWIFT_EUR?: TransactionTypeFeesStructure;
  SWIFT_GBP?: TransactionTypeFeesStructure;
  FX_EXCHANGE?: TransactionTypeFeesStructure;
  CRYPTO_EXCHANGE?: TransactionTypeFeesStructure;
  FASTER_PAYMENTS_GBP?: TransactionTypeFeesStructure;
  TRANSFER_BETWEEN_ACCOUNTS?: TransactionTypeFeesStructure;
  TRANSFER_BETWEEN_COSMONYX_USERS?: TransactionTypeFeesStructure;
  SEPA_INSTANT_EUR?: TransactionTypeFeesStructure;
  CHAPS_GBP?: TransactionTypeFeesStructure;
  FPS_GBP?: TransactionTypeFeesStructure;
}

export interface FeeProfile {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  feeProfileName: string;
  description: string;
  transactionFees: TransactionFees;
  serviceProviderId: string | null;
}

export interface GetFeeProfilesResponse {
  records: FeeProfile[];
  meta: {
    total: number;
  };
}

export interface GetFeeProfilesParams {
  serviceProviderId: string;
  search?: string;
  all?: boolean;
}
