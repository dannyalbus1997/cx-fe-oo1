import { Typography } from "@mui/material";
import { ChipStatus } from "@root/components";
import { paths } from "@root/path";
import { useRouter } from "next/navigation";
import type { TransactionDetailsData } from "../transaction-details-model/transaction-details.interface";


export const ETHEREUM_CHAIN_DROPDOWN_OPTIONS: any[] = [
  {
    id: "1",
    title: "Download Excel",
  },
  {
    id: "2",
    title: "Download PDF",
  },
];

const getStatusChipType = (
  status: string
): "default" | "success" | "warning" | "error" => {
  switch (status) {

    case "On Hold":
      return "warning";
    case "In Progress":
      return "warning";
    case "Completed":
      return "success";
    case "Rejected":
      return "error";
    case "Failed":
      return "error";
    default:
      return "default";
  }
};

export const ETHEREUM_CHAIN_DATA = [
  {
    id: 1,
    transactionId: "SW436061",
    transactionDirection: "Sent",
    name: "James Walker",
    walletAddress: "0x740ECBbCe82c3F000E01a0038e281f3097d403C5",
    amount: "+ USDT15.00",
    status: "On Hold",
    createdDate: "11-24-2025 9:32 AM",
  },
  {
    id: 1,
    transactionId: "SW436061",
    transactionDirection: "Sent",
    name: "Oliver Smith",
    walletAddress: "0x740ECBbCe82c3F000E01a0038e281f3097d403C5",
    amount: "+ USDT15.00",
    status: "In Progress",
    createdDate: "11-24-2025 9:32 AM",
  },
  {
    id: 1,
    transactionId: "SW436061",
    transactionDirection: "Received",
    name: "James Walker",
    walletAddress: "0x740ECBbCe82c3F000E01a0038e281f3097d403C5",
    amount: "+ USDT15.00",
    status: "Completed",
    createdDate: "11-24-2025 9:32 AM",
  },
  {
    id: 1,
    transactionId: "SW436061",
    transactionDirection: "Sent",
    name: "James Walker",
    walletAddress: "0x740ECBbCe82c3F000E01a0038e281f3097d403C5",
    amount: "- USDT15.00",
    status: "Rejected",
    createdDate: "11-24-2025 9:32 AM",
  },
  {
    id: 1,
    transactionId: "SW436061",
    transactionDirection: "Sent",
    name: "Thomas Miller",
    walletAddress: "0x740ECBbCe82c3F000E01a0038e281f3097d403C5",
    amount: "- USDT15.00",
    status: "Failed",
    createdDate: "11-24-2025 9:32 AM",
  },

];


/** Open modal: Completed+Received, Rejected+Sent, Failed+Sent, In Progress+Sent */
const canOpenModal = (transactionDirection: string, status: string): boolean => {
  return (
    (status === "Completed" && transactionDirection === "Received") ||
    (status === "Rejected" && transactionDirection === "Sent") ||
    (status === "Failed" && transactionDirection === "Sent") ||
    (status === "In Progress" && transactionDirection === "Sent")
  );
};

/** Redirect to transaction-details page: On Hold + Sent only */
const shouldRedirectToPage = (transactionDirection: string, status: string): boolean => {
  return status === "On Hold" && transactionDirection === "Sent";
};

/** Row shape from table; when API is integrated, replace with API type and map in parent. */
export interface Erc20TableRow {
  id: number;
  transactionId: string;
  transactionDirection: string;
  name: string;
  walletAddress: string;
  amount: string;
  status: string;
  createdDate: string;
}

export interface OnTransactionIdClickParams {
  row: Erc20TableRow;
}

/** Map table row to modal payload. When API is integrated, fetch details and map API response to TransactionDetailsData instead. */
export const mapErc20RowToTransactionDetails = (row: Erc20TableRow): TransactionDetailsData => {
  const amountStr = row.amount?.trim() ?? "";
  const match = amountStr.match(/^[+-]\s*([A-Za-z]+)([\d.]+)$/);
  const currency = match ? match[1] : "USDT";
  const amount = match ? match[2] : amountStr.replace(/^[+-]\s*[A-Za-z]*/, "").trim() || "-";
  return {
    transactionId: row.transactionId ?? "-",
    descriptionReference: row.transactionId ?? "-",
    status: row.status ?? "-",
    transactionDirection: row.transactionDirection === "Received" ? "Received" : "Sent",
    counterpartyName: row.name ?? "-",
    walletAddress: row.walletAddress ?? "-",
    amount,
    currency,
    walletNetwork: "ERC-20",
    coin: currency,
    beneficiaryWalletAddress: row.walletAddress ?? "-",
  };
};

function TransactionIdCell({
  transactionId,
  row,
  onTransactionIdClick,
}: {
  transactionId: string;
  row: Erc20TableRow;
  onTransactionIdClick?: (params: OnTransactionIdClickParams) => void;
}) {
  const router = useRouter();
  const openModal = canOpenModal(row.transactionDirection, row.status);
  const redirectToPage = shouldRedirectToPage(row.transactionDirection, row.status);
  const isClickable = (openModal && !!onTransactionIdClick) || redirectToPage;

  const handleClick = () => {
    if (redirectToPage) {
      const url = transactionId
        ? `${paths.accountsTransactionDetails}?id=${encodeURIComponent(transactionId)}`
        : paths.accountsTransactionDetails;
      router.push(url);
    } else if (openModal && onTransactionIdClick) {
      onTransactionIdClick({ row });
    }
  };

  return (
    <Typography
      component="span"
      sx={{
        color: isClickable ? "primary.800" : "grayscale.800",
        cursor: isClickable ? "pointer" : "default",
        ...(isClickable && {
          "&:hover": { color: "primary.dark" },
        }),
      }}
      onClick={isClickable ? handleClick : undefined}
    >
      {transactionId}
    </Typography>
  );
}

export const getEthereumChainTableColumns = (
  onTransactionIdClick?: (params: OnTransactionIdClickParams) => void
) => [
    {
      id: "transactionId",
      accessorFn: (row: any) => row.transactionId,
      header: "Transaction ID",
      cell: (info: any) => {
        const row = info.row.original as Erc20TableRow;
        return (
          <TransactionIdCell
            transactionId={info.getValue() || "-"}
            row={row}
            onTransactionIdClick={onTransactionIdClick}
          />
        );
      },
      isSortable: true,
    },
    {
      id: "transactionDirection",
      accessorFn: (row: any) => row.transactionDirection,
      header: "Transaction Direction",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "name",
      accessorFn: (row: any) => row.name,
      header: "Name",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "walletAddress",
      accessorFn: (row: any) => row.walletAddress,
      header: "Wallet Address",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "amount",
      accessorFn: (row: any) => row.amount,
      header: "Amount",
      cell: (info: any) => {
        const amount = info.getValue() as string;
        const isNegative =
          typeof amount === "string"
            ? amount.trim().startsWith("-")
            : Number(amount) < 0;
        return (
          <Typography
            component="span"
            sx={{ color: isNegative ? "error.main" : "success.main" }}
          >
            {amount}
          </Typography>
        );
      },
      isSortable: true,
    },
    {
      id: "status",
      accessorFn: (row: any) => row.status,
      header: "Status",
      cell: (info: any) => {
        const status = info.getValue() as string;
        return <ChipStatus label={status} type={getStatusChipType(status)} size="small" />;
      },
      isSortable: true,
    },
    {
      id: "createdDate",
      accessorFn: (row: any) => row.createdDate,
      header: "Created Date",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },



  ];

