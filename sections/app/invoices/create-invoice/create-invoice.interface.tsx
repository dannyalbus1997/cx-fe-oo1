export interface ClientDetails {
  fullName: string;
  email: string;
  accountType: string;
  country: string;
  address: string;
}

import type { ClientOption } from "./create-invoice.data";

export interface CreateInvoiceFormValues {
  clientEmail: ClientOption | null;
  invoiceType: string;
  partnerBank: string;
  dueDate: string | null;
  currency: string;
  amount: number | string;
  referenceNumber: string;
  emailMessage: string;
  description: string;
}

export interface CreateInvoiceProps {
  invoiceId?: number | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}
