/**
 * API-ready transaction details payload.
 * Map API response to this shape for display (e.g. transactionDetails = mapApiResponseToTransactionDetails(apiResponse)).
 */
export interface TransactionDetailsData {
  transactionId: string;
  descriptionReference: string;
  status: string;
  transactionDirection: "Sent" | "Received";
  /** Recipient name (Sent) or sender name (Received) */
  counterpartyName: string;
  /** Wallet/transfer address shown in summary and beneficiary section */
  walletAddress: string;
  amount: string;
  currency: string;
  /** e.g. "TRC-20", "ERC-20" */
  walletNetwork: string;
  /** e.g. "USDT", "USDC" */
  coin: string;
  /** Optional; falls back to walletAddress when not provided */
  beneficiaryWalletAddress?: string;
}

export interface TransactionDetailsPropsI {
  open: boolean;
  onClose: () => void;
  onDownload?: () => void;
  /** When integrating API: pass fetched transaction details here. For now can be built from table row. */
  transaction?: TransactionDetailsData | null;
  isLoading?: boolean;
}
