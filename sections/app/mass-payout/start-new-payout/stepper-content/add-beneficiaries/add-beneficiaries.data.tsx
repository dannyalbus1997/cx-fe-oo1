"use client";
import { PersonAddIcon, UploadFolderIcon } from "@root/components";

export interface Beneficiary {
  id: string;
  name: string;
  accountNumber: string;
  location: string;
  bankName: string;
}

export const addBeneficiariesOptions = [
  {
    value: "uploadFile",
    label: "Upload File",
    icon: <UploadFolderIcon width="20px" height="20px" />,
    iconBgColor: "grayscale.200",
  },
  {
    value: "addManually",
    label: "Add Manually",
    icon: <PersonAddIcon width="20px" height="20px" />,
    iconBgColor: "grayscale.200",
  },
] as const;


export const UPLOAD_FILE_COLUMNS = [
  "First Name",
  "Last Name",
  "Middle Name",
  "Company Name",
  "Customer Type",
  "Currency",
  "Account Number",
  "IBAN",
  "SWIFT/BIC Code",
  "Bank Name",
  "Address",
  "City",
  "Post Code",
  "Country",
  "Sort Code",
  "Intermediary BIC",
  "Amount",
  "Payment Type"
];
