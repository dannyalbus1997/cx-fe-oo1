export interface CryptoSelectOption {
  _id: string;
  label: string;
}

export interface AddCryptoBeneficiaryFormValues {
  firstName: string;
  lastName: string;
  coin: CryptoSelectOption | null;
  network: CryptoSelectOption | null;
  walletAddress: string;
  attachment: File | null;
}
