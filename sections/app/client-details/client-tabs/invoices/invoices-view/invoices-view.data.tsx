import { ClientDetailsViewLogo } from "@root/images";
import { StaticImageData } from "next/image";

export interface InvoiceViewData {
  invoiceNumber: string;
  issuedOn: string;
  reference: string;
  billedTo: {
    name: string;
    address: string;
  };
  description: {
    items: Array<{
      name: string;
      amount: string;
    }>;
  };
  dueDate: string;
  summary: {
    subtotal: string;
    total: string;
    currency: string;
  };
  company: {
    logo: string | StaticImageData;
    name: string;
    address: string;
    email: string;
  };
  paymentInstructions: {
    title: string;
    instructionText: string;
    accountType: string;
    bankDetails: Array<{
      label: string;
      value: string;
    }>;
  };
  registeredOffice: {
    title: string;
    address: string;
  };
}

export const INVOICE_VIEW_DATA: InvoiceViewData = {
  invoiceNumber: "INV-25-000013",
  issuedOn: "December 3, 2025",
  reference: "-",
  billedTo: {
    name: "Johan Doe",
    address:
      "UNIT 27 Apartment 3A Maple-Ridge Street Toronto ON M4B 1D7 Canada",
  },
  description: {
    items: [
      {
        name: "Item 1",
        amount: "4,000.00",
      },
    ],
  },
  dueDate: "20-Dec-2025",
  summary: {
    subtotal: "4,000.00",
    total: "4,000.00",
    currency: "GBP",
  },
  company: {
    logo: ClientDetailsViewLogo,
    name: "Cosmonyx",
    address: "28, 19628, 55A Avenue,Langley, British Columbia,V3A 3X2, Canada.",
    email: "help@cosmonyx.co.uk",
  },
  paymentInstructions: {
    title: "Payment Instructions",
    instructionText:
      "Kindly make the payment to the following bank account details:",
    accountType: "UK FASTER Payment Account:",
    bankDetails: [
      { label: "Account Name", value: "Syncom LTD" },
      { label: "Account Number", value: "2990 8856" },
      { label: "Currency", value: "GBP, EUR, USD" },
      { label: "Sort Code", value: "04-06-53" },
      { label: "Bank Name", value: "Clear Junction Limited" },
      { label: "Addressable in", value: "SEPA, FPS, CHAPS, BACS" },
      { label: "SWIFT/BIC", value: "CLJUGB21" },
      { label: "IBAN", value: "GB89 CLJU 0413 0729 9088 36" },
    ],
  },
  registeredOffice: {
    title: "Registered Office",
    address: "54 8985, 25 Street, Dubai UAE",
  },
};
