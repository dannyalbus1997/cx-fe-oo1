import type { DropdownOptionI } from "@root/components/dropdown-button/dropdown-button.interface";
import type { SxProps, Theme } from "@mui/material";
import { Typography } from "@mui/material";
import { ChipStatus } from "@root/components";
import dayjs from "dayjs";

export const TRANSACTIONS_PAGE_SIZE = 5;

export function mapTransferTypeToDirection(
  transferType: { label?: string } | null,
): string | undefined {
  if (!transferType?.label) return undefined;
  const label = transferType.label.toLowerCase();
  if (label.includes("incoming")) return "received";
  return "sent";
}

export function mapTransactionToTableRow(item: any): Record<string, any> {
  const amount = item?.amount ?? item?.transactionAmount;
  const currency = item?.currency ?? item?.transactionCurrency ?? "";
  const direction = (item?.transferDirection ?? item?.direction)?.toString?.()
    ?.toLowerCase?.();

  const isCredit =
    direction === "received" ||
    direction === "credit" ||
    (direction == null && amount != null && Number(amount) >= 0) ||
    direction === undefined;
  const amountNum = typeof amount === "number" ? amount : parseFloat(amount);
  const sign = isCredit ? "+" : "-";
  const amountStr =
    amountNum != null && !Number.isNaN(amountNum)
      ? `${sign} ${currency} ${Math.abs(amountNum).toFixed(2)}`
      : "-";
  return {
    id: item?.id ?? item?.transactionId,
    status: item?.status ?? "-",
    createdDate: item?.createdAt
      ? dayjs(item.createdAt).format("MM-DD-YYYY h:mm A")
      : (item?.createdDate ?? "-"),
    transactionId: item?.transactionId ?? item?.reference ?? item?.id ?? "-",
    beneficiary:
      item?.beneficiary ??
      item?.counterpartyName ??
      item?.counterParty ??
      item?.name ??
      "-",
    amount: amountStr,
    debitCredit: isCredit ? "Credit" : "Debit",
    currency: currency || "-",
    transferType: item?.transferMethod ?? item?.transferType ?? "-",
    docs: item?.docs ?? "-",
    description: item?.description ?? "-",
    completed: item?.completedAt
      ? dayjs(item.completedAt).format("DD-MMM-YYYY h:mm A")
      : (item?.completedAt ?? "-"),
    case: item?.case ?? "-",
  };
}

export const SERVICE_PROVIDER_OPTIONS = [
  { _id: "1", label: "Openpayd" },
  { _id: "2", label: "Clear Junction" },
];

export const CURRENCY_OPTIONS = [
  { _id: "1", label: "GBP" },
  { _id: "2", label: "EUR" },
];

/** Alpha2 codes for European countries (EU, EEA, UK, and other Europe) – used to filter country dropdown to Europe only. */
export const EUROPEAN_COUNTRY_ALPHA2 = [
  "AL", "AD", "AT", "AX", "BY", "BE", "BA", "BG", "HR", "CY", "CZ", "DK",
  "EE", "FO", "FI", "FR", "DE", "GI", "GR", "GG", "VA", "HU", "IS", "IE", "IM",
  "IT", "JE", "XK", "LV", "LI", "LT", "LU", "MT", "MD", "MC", "ME", "NL", "MK",
  "NO", "PL", "PT", "RO", "RU", "SM", "RS", "SK", "SI", "ES", "SJ", "SE", "CH",
  "UA", "GB", "TR",
] as const;

export const TRANSFER_METHOD_OPTIONS = [
  { _id: "1", label: "SWIFT" },
  { _id: "2", label: "SEPA" },
  { _id: "3", label: "SEPA Instant" },
  { _id: "4", label: "FPS" },
  { _id: "5", label: "CHAPS" },
  { _id: "6", label: "Incoming Funds" },
  { _id: "7", label: "Account Integration Fee" },
  { _id: "8", label: "FX Exchange" },
  { _id: "9", label: "Fiat Crypto" },
  { _id: "10", label: "Crypto Fiat" },
];

export const STATUS_OPTIONS = [
  { _id: "1", label: "Pending Compliance" },
  { _id: "2", label: "Completed" },
  { _id: "3", label: "Pending Clearance" },
  { _id: "4", label: "On Hold Compliance" },
  { _id: "5", label: "Declined" },
  { _id: "6", label: "Pending PB" },
];

/** Transaction filter status values for GET /transactions/by-account (API enum) */
export const TRANSACTION_STATUS_FILTER_OPTIONS = [
  { _id: "", label: "--" },
  { _id: "IN_PROGRESS", label: "IN_PROGRESS" },
  { _id: "PENDING_COMPLIANCE", label: "PENDING_COMPLIANCE" },
  { _id: "ON_HOLD_COMPLIANCE", label: "ON_HOLD_COMPLIANCE" },
  { _id: "ON_HOLD", label: "ON_HOLD" },
  { _id: "FAILED", label: "FAILED" },
  { _id: "PENDING_SP", label: "PENDING_SP" },
  { _id: "PENDING_CLEARANCE", label: "PENDING_CLEARANCE" },
  { _id: "DECLINED", label: "DECLINED" },
  { _id: "REJECTED", label: "REJECTED" },
  { _id: "COMPLETED", label: "COMPLETED" },
];

export const ACCOUNT_OPTIONS = [
  { _id: "1", label: "Account 1" },
  { _id: "2", label: "Account 2" },
  { _id: "3", label: "Account 3" },
];

export const DOWNLOAD_MENU_SX_PROPS: SxProps<Theme> = {
  "& .MuiPaper-root": {
    borderRadius: 2,
    boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
    mt: 1,
    minWidth: 160,
    py: 0.5,
  },
  "& .MuiMenuItem-root": {
    px: 2,
    py: 1.25,
    fontSize: "16px",
    "&:hover": {
      backgroundColor: "action.hover",
    },
    "& .MuiTypography-root": {
      color: "#000000 !important",
      fontSize: "16px",
    },
  },
};

export const TRANSACTION_DATA = [
  {
    id: 1,
    status: "Pending Compliance",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "SW436061",
    counterParty: "Scom",
    amount: "+ £15.00",
    debitCredit: "Credit",
    currency: "GBP",
    transferType: "Incoming Funds",
    docs: ".PDF",
    description: "RF £15.00-",
    completed: "16-Feb-2024 3:03 PM",
    case: "-",
  },
  {
    id: 2,
    status: "Completed",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "TF567175",
    counterParty: "Scom",
    amount: "- £15.00",
    debitCredit: "Credit",
    currency: "GBP",
    transferType: "Incoming Funds",
    docs: "-",
    description: "RF £15.00-",
    completed: "16-Feb-2024 3:03 PM",
    case: "-",
  },
  {
    id: 3,
    status: "Pending Clearance",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "TF567175",
    counterParty: "Scom",
    amount: "- £15.00",
    debitCredit: "Debit",
    currency: "GBP",
    transferType: "Incoming Funds",
    docs: "-",
    description: "TF £15.00-",
    completed: "16-Feb-2024 3:03 PM",
    case: "-",
  },
  {
    id: 4,
    status: "On Hold Compliance",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "FP171754",
    counterParty: "Warner Bros LTD",
    amount: "+ $30.00",
    debitCredit: "Credit",
    currency: "USD",
    transferType: "Incoming Funds",
    docs: "-",
    description: "-",
    completed: "16-Feb-2024 3:03 PM",
    case: "-",
  },
  {
    id: 5,
    status: "Declined",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "IF940789",
    counterParty: "STC",
    amount: "+ £100.00",
    debitCredit: "Credit",
    currency: "GBP",
    transferType: "Incoming Funds",
    docs: "-",
    description: "-",
    completed: "16-Feb-2024 3:03 PM",
    case: "-",
  },
  {
    id: 6,
    status: "Pending PB",
    createdDate: "11-24-2025 9:32 AM",
    transactionId: "OF162054",
    counterParty: "Arnold UK",
    amount: "- $60.00",
    debitCredit: "Debit",
    currency: "USD",
    transferType: "Incoming Funds",
    docs: "-",
    description: "-",
    completed: "16-Feb-2024 3:03 PM",
    case: "-",
  },
];

export const createDownloadOptions = (
  handleDownloadExcel: (closeMenu: () => void) => void,
  handleDownloadPDF: (closeMenu: () => void) => void,
): DropdownOptionI[] => [
  {
    id: 1,
    title: "Download Excel",
    handleClick: handleDownloadExcel,
    titleSx: {
      color: "#000000",
    } as SxProps<Theme>,
  },
  {
    id: 2,
    title: "Download PDF",
    handleClick: handleDownloadPDF,
    titleSx: {
      color: "#000000",
    } as SxProps<Theme>,
  },
];

export const STATUS_MAP: Record<string, { type: any; label: string }> = {
  "Pending Compliance": { type: "warning", label: "Pending Compliance" },
  Completed: { type: "success", label: "Completed" },
  "Pending Clearance": { type: "info", label: "Pending Clearance" },
  "On Hold Compliance": { type: "default", label: "On Hold Compliance" },
  Declined: { type: "error", label: "Declined" },
  "Pending PB": { type: "warning", label: "Pending PB" },
  // API transaction status values (filter + table display)
  IN_PROGRESS: { type: "info", label: "IN_PROGRESS" },
  PENDING_COMPLIANCE: { type: "warning", label: "PENDING_COMPLIANCE" },
  ON_HOLD_COMPLIANCE: { type: "default", label: "ON_HOLD_COMPLIANCE" },
  ON_HOLD: { type: "default", label: "ON_HOLD" },
  FAILED: { type: "error", label: "FAILED" },
  PENDING_SP: { type: "warning", label: "PENDING_SP" },
  PENDING_CLEARANCE: { type: "info", label: "PENDING_CLEARANCE" },
  DECLINED: { type: "error", label: "DECLINED" },
  REJECTED: { type: "error", label: "REJECTED" },
  COMPLETED: { type: "success", label: "COMPLETED" },
};

export const TRANSACTION_COLUMNS = [
  {
    id: "status",
    accessorFn: (row: any) => row.status,
    header: "Status",
    cell: (info: any) => {
      const status = info.getValue();
      const config = STATUS_MAP[status] || { type: "default", label: status };
      return (
        <ChipStatus label={config.label} type={config.type} size="small" />
      );
    },
    isSortable: true,
  },
  {
    id: "createdDate",
    accessorFn: (row: any) => row.createdDate,
    header: "Created Date",
    cell: (info: any) => info.getValue(),
    isSortable: true,
  },
  {
    id: "transactionId",
    accessorFn: (row: any) => row.transactionId,
    header: "Transaction ID",
    cell: (info: any) => (
      <Typography
        sx={{
          color: "primary.main",
          textDecoration: "underline",
          cursor: "pointer",
        }}
      >
        {info.getValue()}
      </Typography>
    ),
    isSortable: true,
  },
  {
    id: "beneficiary",
    accessorFn: (row: any) => row.beneficiary,
    header: "Beneficiary",
    cell: (info: any) => info.getValue(),
    isSortable: true,
  },
  {
    id: "amount",
    accessorFn: (row: any) => row.amount,
    header: "Amount",
    cell: (info: any) => (
      <Typography
        sx={{
          fontWeight: 600,
          color: info.row.original.amount.startsWith("+")
            ? "success.main"
            : "error.main",
        }}
      >
        {info.getValue()}
      </Typography>
    ),
    isSortable: true,
  },
  {
    id: "debitCredit",
    accessorFn: (row: any) => row.debitCredit,
    header: "Debit/Credit",
    cell: (info: any) => info.getValue(),
    isSortable: true,
  },
  {
    id: "currency",
    accessorFn: (row: any) => row.currency,
    header: "Currency",
    cell: (info: any) => info.getValue(),
    isSortable: true,
  },
  {
    id: "transferType",
    accessorFn: (row: any) => row.transferType,
    header: "Transfer Type",
    cell: (info: any) => info.getValue(),
    isSortable: true,
  },
  {
    id: "completed",
    accessorFn: (row: any) => row.completed,
    header: "Completed",
    cell: (info: any) => info.getValue(),
    isSortable: true,
  },
  {
    id: "task",
    accessorFn: (row: any) => row.case,
    header: "task",
    cell: (info: any) => (
      <Typography
        sx={{
          color: info.getValue() === "-" ? "grayscale.500" : "grayscale.900",
        }}
      >
        {info.getValue()}
      </Typography>
    ),
    isSortable: true,
  },
];
