export interface CryptoWalletAccount {
  id: string;
  /**
   * Friendly label for the wallet owner shown in the card body.
   */
  label?: string;
  coin?: string;
  assetSymbol?: string;
  network: string;
  walletAddress: string;
  attachment?: string;
  createdAt?: string;
  firstName?: string;
  lastName?: string;
  /**
   * ISO string date so we can easily format it for display.
   */
  dateAdded?: string;
}

export interface CryptoBeneficiary {
  id: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  createdAt?: string;
  updatedAt?: string;
  wallets: CryptoWalletAccount[];
}

export interface CryptoBeneficiaryCardProps {
  beneficiary: CryptoBeneficiary;
  index: number;
  onAddAnotherWallet: (beneficiaryId: string) => void;
  onDeleteWallet: (walletId: string) => void;
  onViewWallet: (walletId: string) => void;
}

export interface CryptoBeneficiaryMeta {
  page: number;
  pages: number;
  limit: number;
  total: number;
}

export interface CryptoBeneficiariesResponse {
  data: {
    records: CryptoBeneficiary[];
    meta: CryptoBeneficiaryMeta;
  };
  message: string;
  errors: null;
}
