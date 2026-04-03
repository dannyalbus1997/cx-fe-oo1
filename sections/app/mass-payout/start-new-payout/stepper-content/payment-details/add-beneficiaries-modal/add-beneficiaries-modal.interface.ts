export interface BeneficiaryOption {
  id: string;
  name: string;
  accountNumber: string;
  country: string;
  bankName: string;
  /** Used when posting to mass payout beneficiaries API */
  iban?: string | null;
  bicSwift?: string | null;
  bankAddress?: string | null;
  bankCity?: string | null;
  bankPostCode?: string | null;
  currencyCode?: string | null;
}

export interface AddBeneficiariesModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (selectedBeneficiaries: BeneficiaryOption[]) => void;
  beneficiaryOptions?: BeneficiaryOption[];
  massPayoutId?: string;
}

export interface BeneficiaryAccountRecord {
  id: string;
  bankAccountHolderName: string | null;
  accountNumber: string | null;
  iban: string | null;
  sortCode?: string | null;
  bicSwift?: string | null;
  bankAddress?: string | null;
  bankCity?: string | null;
  bankPostCode?: string | null;
  bankCountry: string | null;
  bankName: string | null;
  currencyCode?: string | null;
}
