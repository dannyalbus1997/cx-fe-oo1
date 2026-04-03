import React from "react";
import { Box } from "@mui/material";
import ChipStatus from "@root/components/chips/Chip";
import type { PendingTransactionCBDataItem } from "./pending-transaction-cb-table.interface";

type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
  pending: { label: "Pending", type: "warning" },
  approved: { label: "Approved", type: "success" },
  rejected: { label: "Rejected", type: "error" },
  "in progress": { label: "In Progress", type: "info" },
};

const renderChip = (
  value: string,
  map: Record<string, { label?: string; type: ChipType }>
): JSX.Element => {
  const key = value?.toLowerCase?.() ?? "";
  const config = map[key] ?? { type: "default", label: value };
  return (
    <ChipStatus label={config.label ?? value} type={config.type} size="small" />
  );
};

const renderTransactionId = (value: string): JSX.Element => {
  return (
    <Box
      component="span"
      sx={{
        color: "primary.main",
        textDecoration: "underline",
        cursor: "pointer",
        fontWeight: 500,
        "&:hover": {
          color: "primary.dark",
        },
      }}
    >
      {value}
    </Box>
  );
};

export const PENDING_TRANSACTION_CB_DATA: PendingTransactionCBDataItem[] = [
  // Mock data - will be replaced with API integration later
];

export const PENDING_TRANSACTION_CB_COLUMNS: any = [
  {
    id: "transactionId",
    accessorFn: (row: PendingTransactionCBDataItem) => row.transactionId,
    header: "Transaction ID",
    cell: (info: any) => renderTransactionId(info.getValue()),
    isSortable: true,
  },
  {
    id: "createdAt",
    accessorFn: (row: PendingTransactionCBDataItem) => row.createdAt,
    header: "Created At",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "reference",
    accessorFn: (row: PendingTransactionCBDataItem) => row.reference,
    header: "Reference",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "senderBeneficiary",
    accessorFn: (row: PendingTransactionCBDataItem) => row.senderBeneficiary,
    header: "Sender/Beneficiary",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "type",
    accessorFn: (row: PendingTransactionCBDataItem) => row.type,
    header: "Type",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "amount",
    accessorFn: (row: PendingTransactionCBDataItem) => row.amount,
    header: "Amount",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "status",
    accessorFn: (row: PendingTransactionCBDataItem) => row.status,
    header: "Status",
    cell: (info: any) => renderChip(info.getValue(), statusChipMap),
    isSortable: true,
  },
  {
    id: "actions",
    header: "Actions",
    cell: () => "-",
    isSortable: false,
  },
];

export const DOWNLOAD_OPTIONS: any[] = [
  {
    id: "1",
    title: "Download Excel",
  },
  {
    id: "2",
    title: "Download PDF",
  },
];

