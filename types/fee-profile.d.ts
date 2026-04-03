// Fee structure for a single transaction type
interface FeeStructure {
  baseFee?: number;
  percentageFee?: number;
  minimumFee?: number;
  maximumFee?: number;
}

// Fee configuration for incoming/outgoing funds
interface TransactionFeeConfig {
  enabled: boolean;
  incomingFunds?: FeeStructure;
  outgoingFunds?: FeeStructure;
}

// Transaction fee types
interface TransactionFees {
  transferBetweenAccounts?: TransactionFeeConfig;
  transferBetweenCosmonyxUsers?: TransactionFeeConfig;
  swiftEur?: TransactionFeeConfig;
  sepa?: TransactionFeeConfig;
  sepaInstant?: TransactionFeeConfig;
  fxExchange?: TransactionFeeConfig;
  cryptoExchange?: TransactionFeeConfig;
}

// Main fee profile interface
export interface FeeProfile {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  transactionFees: TransactionFees;
  createdAt?: string;
  updatedAt?: string;
}

// Payload for creating/updating fee profiles
export interface FeeProfilePayload {
  name: string;
  description?: string;
  isActive?: boolean;
  transactionFees: TransactionFees;
}
