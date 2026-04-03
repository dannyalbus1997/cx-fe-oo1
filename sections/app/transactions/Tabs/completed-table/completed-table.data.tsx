import React from "react";
import { Box, Typography } from "@mui/material";
import ChipStatus from "@root/components/chips/Chip";
import type { CompletedTableDataItem } from "./completed-table.interface";
import { CustomTypography } from "@root/components";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";

function TransactionIdCell({ transactionId }: { transactionId: string }) {
  const router = useRouter();
  return (
    <Typography
      sx={{
        color: "primary.800",
        textDecoration: "underline",
        cursor: "pointer",
      }}
      onClick={() => router.push(`${paths.transactions.detail(transactionId)}`)}
    >
      {transactionId}
    </Typography>
  );
}


type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
  completed: { label: "Completed", type: "success" },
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

export const COMPLETED_TABLE_DATA: CompletedTableDataItem[] = [
  {
    id: 1,
    status: "Completed",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "SWJ36061",
    customer: "Jenny Wilson",
    beneficiary: "Scom",
    amount: "+ £ 15.00",
    currency: "GBP",
    transferType: "Incoming Funds",
    completedDate: "-",
    tag: "-",
  },
  {
    id: 2,
    status: "Completed",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "TF567175",
    customer: "Emma Watson",
    beneficiary: "Scom",
    amount: "- £ 15.00",
    currency: "GBP",
    transferType: "Incoming Funds",
    completedDate: "16-Feb-2024 3:03 PM",
    tag: "-",
  },
  {
    id: 3,
    status: "Completed",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "TF567175",
    customer: "Emma Watson",
    beneficiary: "Scom",
    amount: "- £ 15.00",
    currency: "GBP",
    transferType: "Onboarding Fees",
    completedDate: "-",
    tag: "-",
  },
  {
    id: 4,
    status: "Completed",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "FP171754",
    customer: "William Johns",
    beneficiary: "Warner Bros LTD",
    amount: "+ € 30.00",
    currency: "EUR",
    transferType: "Incoming Funds",
    completedDate: "-",
    tag: "-",
  },
  {
    id: 5,
    status: "Completed",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "IP940789",
    customer: "Jimm Carry",
    beneficiary: "STC",
    amount: "+ € 100.00",
    currency: "EUR",
    transferType: "Incoming Funds",
    completedDate: "-",
    tag: "-",
  },
];

export const COMPLETED_TABLE_COLUMNS: any = [
  {
    id: "status",
    accessorFn: (row: CompletedTableDataItem) => row.status,
    header: "Status",
    cell: (info: any) => renderChip(info.getValue(), statusChipMap),
    isSortable: true,
  },
  {
    id: "createdDate",
    accessorFn: (row: CompletedTableDataItem) => row.createdDate,
    header: "Created Date",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "transactionId",
    accessorFn: (row: CompletedTableDataItem) => row.transactionId,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Transaction ID
      </CustomTypography>
    ),
    cell: (info: any) => (
      <TransactionIdCell transactionId={info.getValue()} />
    ),
    isSortable: true,
  },
  {
    id: "customer",
    accessorFn: (row: CompletedTableDataItem) => row.customer,
    header: "Customer",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "beneficiary",
    accessorFn: (row: CompletedTableDataItem) => row.beneficiary,
    header: "Beneficiary",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "amount",
    accessorFn: (row: CompletedTableDataItem) => row.amount,
    header: "Amount",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "currency",
    accessorFn: (row: CompletedTableDataItem) => row.currency,
    header: "Currency",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "transferType",
    accessorFn: (row: CompletedTableDataItem) => row.transferType,
    header: "Transfer Type",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "completedDate",
    accessorFn: (row: CompletedTableDataItem) => row.completedDate,
    header: "Completed Date",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "tag",
    accessorFn: (row: CompletedTableDataItem) => row.tag,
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

