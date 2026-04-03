export interface MassPayoutBeneficiaryRecord {
  data: {
    "First Name"?: string;
    "Last Name"?: string;
    "Middle Name"?: string;
    "Company Name"?: string;
    "Customer Type"?: string;
    "Account Number"?: string;
    "Sort Code"?: string;
    IBAN?: string;
    "SWIFT/BIC Code"?: string;
    "Intermediary BIC"?: string;
    "Bank Name"?: string;
    Address?: string;
    City?: string;
    "Post Code"?: string;
    Country?: string;
    Currency?: string;
    Amount?: string;
  };
  rowId: string;
  errors: string[];
  source: string;
  isValid: boolean;
}

export interface BeneficiaryTableDataItem {
  id: number;
  data: {
    firstName?: string;
    lastName?: string;
    currency: string;
    beneficiariesReference: string;
    iban: string;
    swiftBicCode: string;
    address: string;
    city: string;
    postCode: string;
    country: string;
    amount: string;
  };

}

export interface BeneficiaryOption {
  id: string;
  name: string;
  accountNumber: string;
  country: string;
  bankName: string;
}
