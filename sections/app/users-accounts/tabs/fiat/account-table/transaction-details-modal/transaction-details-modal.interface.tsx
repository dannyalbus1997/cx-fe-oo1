export interface TransactionDetailsModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
  transaction: {
    data?: {
      transactionId?: string;
      status?: string;
      reference?: string;
      createdAt?: string;
      completedAt?: string;
      senderDetail?: {
        clientId?: string;
        customer?: string;
      };
      beneficiaryDetails?: {
        name?: string;
        accountNumber?: string;
        sortCode?: string;
        iban?: string;
        bic?: string;
      };
      purposeOfPayment?: {
        category?: string;
        description?: string;
      };
      transferType?: {
        method?: string;
        debitCredit?: string;
        amountWithCurrency?: string;
      };
      customer?: string;
      beneficiary?: string;
      amount?: string;
      debitCredit?: string;
      currency?: string;
      transferTypeFlat?: string;
    };
  } | null;
  isLoading: boolean;
}
  