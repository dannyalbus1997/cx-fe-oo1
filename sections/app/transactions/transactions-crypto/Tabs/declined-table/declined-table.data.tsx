import React from "react";
import { Box } from "@mui/material";
import ChipStatus from "@root/components/chips/Chip";
import type { DeclinedTableDataItem } from "./declined-table.interface";

type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
  declined: { label: "Declined", type: "error" },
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

export const DECLINED_TABLE_DATA: DeclinedTableDataItem[] = [
  {
    id: 1,
    status: "Declined",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "SWJ36061",
    customer: "Jenny Wilson",
    beneficiary: "Scom",
    amount: "+ £ 15.00",
    debitCredit: "Credit",
    currency: "GBP",
    transferType: "Incoming Funds",
    completedDate: "-",
    tag: "-",
  },
  {
    id: 2,
    status: "Declined",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "TF567175",
    customer: "Emma Watson",
    beneficiary: "Scom",
    amount: "- £ 15.00",
    debitCredit: "Credit",
    currency: "GBP",
    transferType: "Incoming Funds",
    completedDate: "16-Feb-2024 3:03 PM",
    tag: "-",
  },
  {
    id: 3,
    status: "Declined",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "TF567175",
    customer: "Emma Watson",
    beneficiary: "Scom",
    amount: "- £ 15.00",
    debitCredit: "Debit",
    currency: "GBP",
    transferType: "Onboarding Fees",
    completedDate: "-",
    tag: "-",
  },
  {
    id: 4,
    status: "Declined",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "FP171754",
    customer: "William Johns",
    beneficiary: "Warner Bros LTD",
    amount: "+ € 30.00",
    debitCredit: "Credit",
    currency: "EUR",
    transferType: "Incoming Funds",
    completedDate: "-",
    tag: "-",
  },
  {
    id: 5,
    status: "Declined",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "IP940789",
    customer: "Jimm Carry",
    beneficiary: "STC",
    amount: "+ € 100.00",
    debitCredit: "Credit",
    currency: "EUR",
    transferType: "Incoming Funds",
    completedDate: "-",
    tag: "-",
  },
];

export const DECLINED_TABLE_COLUMNS: any = [
  {
    id: "status",
    accessorFn: (row: DeclinedTableDataItem) => row.status,
    header: "Status",
    cell: (info: any) => renderChip(info.getValue(), statusChipMap),
    isSortable: true,
  },
  {
    id: "createdDate",
    accessorFn: (row: DeclinedTableDataItem) => row.createdDate,
    header: "Created Date",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "transactionId",
    accessorFn: (row: DeclinedTableDataItem) => row.transactionId,
    header: "Transaction ID",
    cell: (info: any) => renderTransactionId(info.getValue()),
    isSortable: true,
  },
  {
    id: "customer",
    accessorFn: (row: DeclinedTableDataItem) => row.customer,
    header: "Customer",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "beneficiary",
    accessorFn: (row: DeclinedTableDataItem) => row.beneficiary,
    header: "Beneficiary",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "amount",
    accessorFn: (row: DeclinedTableDataItem) => row.amount,
    header: "Amount",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "debitCredit",
    accessorFn: (row: DeclinedTableDataItem) => row.debitCredit,
    header: "Debit/Credit",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "currency",
    accessorFn: (row: DeclinedTableDataItem) => row.currency,
    header: "Currency",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "transferType",
    accessorFn: (row: DeclinedTableDataItem) => row.transferType,
    header: "Transfer Type",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "completedDate",
    accessorFn: (row: DeclinedTableDataItem) => row.completedDate,
    header: "Completed Date",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "tag",
    accessorFn: (row: DeclinedTableDataItem) => row.tag,
    header: "Tag",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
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

