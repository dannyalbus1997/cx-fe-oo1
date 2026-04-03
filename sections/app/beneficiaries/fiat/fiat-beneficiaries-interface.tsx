export interface FiatBeneficiaryAccount {
  id: string;
  bankAccountHolderName: string;
  bankAddress: string;
  accountFriendlyName?: string;
  bankCity: string;
  bankCountry: string;
  bankPostCode: string;
  accountNumber: string;
  sortCode?: string;
  iban?: string;
  bicSwift?: string;
  recipientReference?: string;
  bankName?: string;
  currencyCode: string;
  beneficiaryId: string;
  createdAt: string;
  updatedAt: string;
  [key: string]: any;
}

export interface FiatBeneficiaryResponse {
  id: string;
  firstName: string;
  lastName: string;
  companyName?: string;
  friendlyName: string;
  dob: string;
  country: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  beneficiaryAccounts: FiatBeneficiaryAccount[];
  paymentMethods?: string[];
  transferMethods?: string[];
  [key: string]: any;
}

export interface GetBeneficiariesResponse {
  data: {
    records: FiatBeneficiaryResponse[];
    meta: {
      page?: number;
      pages?: number;
      limit: number;
      offset: number;
      total: number;
    };
  };
  message: string;
  errors: any;
}


