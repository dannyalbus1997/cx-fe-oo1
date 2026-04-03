import { Typography } from "@mui/material";
import { ChipStatus, CustomTypography } from "@root/components";
import { paths } from "@root/path";
import { useRouter } from "next/navigation";
import type { TransactionAllTableDataItem } from "./all-table.interface";
import {
  TRANSACTION_STATUS_CHIP_CONFIG,
  TransactionStatusUserView,
  type TransactionStatusChipType,
} from "./transaction-status-user-view.enum";
import dayjs from "dayjs";

export type { TransactionStatusChipType };

const renderChip = (value: string): JSX.Element => {
  const config = getTransactionStatusChipConfig(value);
  return (
    <ChipStatus label={config.label} type={config.type} size="small" />
  );
};

function TransactionIdCell({ transactionId }: { transactionId: string }) {
  const router = useRouter();
  return (
    <Typography
      sx={{
        color: "primary.800",
        cursor: "pointer",
      }}
      onClick={() => router.push(`${paths.transactions.detail(transactionId)}`)}
    >
      {transactionId}
    </Typography>
  );
}


const LEGACY_STATUS_TO_ENUM: Record<string, TransactionStatusUserView> = {
  KYT_PENDING: TransactionStatusUserView.PENDING_COMPLIANCE,
  KYT_UNDER_REVIEW: TransactionStatusUserView.ON_HOLD_COMPLIANCE,
  REJECTED: TransactionStatusUserView.REJECTED,
  PROVIDER_PENDING: TransactionStatusUserView.PENDING_SP,
  PROCESSING: TransactionStatusUserView.PENDING_SP,
  PENDING_COMPLIANCE_APPROVAL: TransactionStatusUserView.PENDING_COMPLIANCE,
  DECLINED: TransactionStatusUserView.DECLINED,
};

function normalizeStatusKey(status: string): string {
  return (status ?? "").trim().toUpperCase().replace(/\s+/g, "_");
}

export function getTransactionStatusChipConfig(status: string | undefined): {
  label: string;
  type: TransactionStatusChipType;
} {
  if (status == null || status === "") {
    return { label: "-", type: "default" };
  }
  const key = normalizeStatusKey(status);
  const enumStatus =
    LEGACY_STATUS_TO_ENUM[key] ??
    (Object.values(TransactionStatusUserView).includes(
      key as TransactionStatusUserView,
    )
      ? (key as TransactionStatusUserView)
      : null);
  const config = enumStatus
    ? TRANSACTION_STATUS_CHIP_CONFIG[enumStatus]
    : { label: status, type: "default" as TransactionStatusChipType };
  return { label: config.label, type: config.type };
}

export const ALL_TABLE_DATA: TransactionAllTableDataItem[] = [];

export const ALL_TABLE_COLUMNS: any = [
  {
    id: "status",
    accessorFn: (row: TransactionAllTableDataItem) => row.status || "-",
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Status
      </CustomTypography>
    ),
    cell: (info: any) => renderChip(info.getValue() || "-"),
    isSortable: true,
  },
  {
    id: "createdDate",
    accessorFn: (row: TransactionAllTableDataItem) => row.createdAt,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Created Date
      </CustomTypography>
    ),
    cell: (info: any) => {
      const value = info.getValue();
      const formatted = value ? dayjs(value).format("DD-MMM-YYYY h:mm A") : "-";
      return (
        <CustomTypography
          variant="textXs"
          customStyles={{ color: "grayscale.900" }}
        >
          {formatted || "-"}
        </CustomTypography>
      );
    },
    isSortable: true,
  },
  {
    id: "transactionId",
    accessorFn: (row: TransactionAllTableDataItem) => row.transactionId,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Transaction ID
      </CustomTypography>
    ),
    cell: (info: any) => (
      <TransactionIdCell transactionId={info.getValue() || "-"} />
    ),
    isSortable: true,
  },
  {
    id: "customer",
    accessorFn: (row: TransactionAllTableDataItem) => row.customer,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Customer
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-" }
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "beneficiary",
    accessorFn: (row: TransactionAllTableDataItem) => row.beneficiary,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Beneficiary
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-" }
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "amount",
    accessorFn: (row: TransactionAllTableDataItem) => row.amount,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Amount
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-" }
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "debitCredit",
    accessorFn: (row: TransactionAllTableDataItem) => row.debitCredit,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Debit/Credit
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-" }
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "currency",
    accessorFn: (row: TransactionAllTableDataItem) => row.currency,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Currency
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-"}
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "transferType",
    accessorFn: (row: TransactionAllTableDataItem) => row.transferType,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Transfer Type
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-"}
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "completedDate",
    accessorFn: (row: TransactionAllTableDataItem) => row.completedAt || "-",
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Completed Date
      </CustomTypography>
    ),
    cell: (info: any) => {
      const value = info.getValue();
      const formatted = value ? dayjs(value).format("DD-MMM-YYYY h:mm A") : "-";
      return (
        <CustomTypography
          variant="textXs"
          customStyles={{ color: "grayscale.900" }}
        >
          {formatted || "-"}
        </CustomTypography>
      );
    },
    isSortable: true,
  },
  {
    id: "tagName",
    accessorFn: (row: TransactionAllTableDataItem) => row.tagName,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Tag
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-"}
      </CustomTypography>
    ),
    isSortable: true,
  },
];

export const DOWNLOAD_OPTIONS: any[] = [
  {
    id: "excel",
    title: "Download Excel",
  },
  {
    id: "pdf",
    title: "Download PDF",
  },
];
