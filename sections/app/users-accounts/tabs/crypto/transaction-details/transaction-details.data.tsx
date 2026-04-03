"use client";

import { BoxLayout, IconButton, DeleteIcon, EyeIcon } from "@root/components";

export interface CryptoDocumentRow {
  id: string;
  uploadedAt?: string;
  documentName?: string;
  uploadedBy?: string;
  documentUrl?: string;
}

export const CRYPTO_TRANSACTION_DOCUMENTS_COLUMNS: any = (
  onViewDocument?: (document: CryptoDocumentRow) => void,
  onDeleteDocument?: (id: string) => void
) => [
  {
    id: "uploadedAt",
    accessorFn: (row: any) => row?.uploadedAt,
    header: "Uploaded At",
    cell: (info: any) => info?.getValue() ?? "-",
    isSortable: false,
  },
  {
    id: "documentName",
    accessorFn: (row: any) => row?.documentName,
    header: "Document Name",
    cell: (info: any) => info?.getValue() ?? "-",
    isSortable: false,
  },
  {
    id: "uploadedBy",
    accessorFn: (row: any) => row?.uploadedBy,
    header: "Uploaded By",
    cell: (info: any) => info?.getValue() ?? "-",
    isSortable: false,
  },
  {
    id: "action",
    accessorFn: (row: any) => row,
    header: "Action",
    cell: (info: any) => {
      const document = info.getValue() as CryptoDocumentRow;
      return (
        <BoxLayout display="flex" gap={0.5}>
          <IconButton
            icon={<EyeIcon width="20px" height="20px" iconColor="grayscale.500" />}
            onClick={(e) => {
              e.stopPropagation();
              if (document) onViewDocument?.(document);
            }}
            aria-label="View document"
          />
          <IconButton
            icon={<DeleteIcon width="20px" height="20px" iconColor="grayscale.500" />}
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              if (document?.id) onDeleteDocument?.(document.id);
            }}
            aria-label="Delete document"
          />
        </BoxLayout>
      );
    },
    isSortable: false,
  },
];

/** Mock data for On Hold + Sent page; replace with API when ready */
export const MOCK_CRYPTO_TRANSACTION_DOCUMENTS = [
  {
    id: "1",
    uploadedAt: "30/11/2025",
    documentName: "Supporting Document",
    uploadedBy: "User Active",
  },
];

// Mock data for On Hold + Sent page; replace with API when ready
export const sender = {
  customer: "John",
  walletAddress: "0xf2dDaa6126c428e7F20BD0600f09aFb27196C9a6",
  walletNetwork: "TRC20",
  coin: "USDT",
};

export const beneficiary = {
  name: "Scom",
  walletAddress: "TTPSASbWGuE4c6J6XeLBYzxVJwcPsHvAzd",
  walletNetwork: "TRC20",
  coin: "USDT",
};

export const description = "Other Payments";
export const network = "TRC20";
export const comment =
  "Your transfer is on hold. Kindly upload required document.";
export const amount = "USDT 100.00";
