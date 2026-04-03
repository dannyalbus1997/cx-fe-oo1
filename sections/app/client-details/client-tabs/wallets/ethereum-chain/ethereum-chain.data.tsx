import { Typography } from "@mui/material";
import { ChipStatus } from "@root/components";
import { paths } from "@root/path";
import { useRouter } from "next/navigation";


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
): "default" | "success" | "warning" | "error" | "inherit" | "info" => {
  switch (status) {
    case "Pending Compliance":
    case "Pending SP":
      return "warning";
    case "Completed":
      return "success";
    case "Pending Clearance":
      return "info";
    case "On Hold Compliance":
      return "inherit";
    case "Declined":
      return "error";
    default:
      return "default";
  }
};

export const ETHEREUM_CHAIN_DATA = [
    {
        id: 1,
        status: "Pending Compliance",
        createdDate: "11-24-2025 9:32 AM",
        transactionId: "SW436061",
        beneficiary: "Scom",
        amount: "+ USDT15.00",
        debitCredit: "Credit",
        currency: "USDT",
        walletNetwork: "ERC20",
        completedDate: "16-Feb-2024 3:03 PM",
        tag: "-",
    },
    {
        id: 2,
        status: "Pending SP",
        createdDate: "11-24-2025 9:32 AM",
        transactionId: "TF567175",
        beneficiary: "Scom",
        amount: "- USDT15.00",
        debitCredit: "Debit",
        currency: "USDC",
        walletNetwork: "TRC20",
        completedDate: "16-Feb-2024 3:03 PM",
        tag: "-",
    },
    {
        id: 3,
        status: "Completed",
        createdDate: "11-24-2025 9:32 AM",
        transactionId: "AS123456",
        beneficiary: "Scom",
        amount: "- USDT15.00",
        debitCredit: "Debit",
        currency: "USDC",
        walletNetwork: "TRC20",
        completedDate: "16-Feb-2024 3:03 PM",
        tag: "-",
    },
    {
        id: 4,
        status: "Pending Clearance",
        createdDate: "11-24-2025 9:32 AM",
        transactionId: "AS123456",
        beneficiary: "Scom",
        amount: "- USDT15.00",
        debitCredit: "Debit",
        currency: "USDC",
        walletNetwork: "TRC20",
        completedDate: "16-Feb-2024 3:03 PM",
        tag: "-",
    },
    {
        id: 5,
        status: "On Hold Compliance",
        createdDate: "11-24-2025 9:32 AM",
        transactionId: "AS123456",
        beneficiary: "Scom",
        amount: "- USDT15.00",
        debitCredit: "Debit",
        currency: "USDC",
        walletNetwork: "TRC20",
        completedDate: "16-Feb-2024 3:03 PM",
        tag: "-",
    },
    {
        id: 5,
        status: "Declined",
        createdDate: "11-24-2025 9:32 AM",
        transactionId: "AS123456",
        beneficiary: "Scom",
        amount: "- USDT15.00",
        debitCredit: "Debit",
        currency: "USDC",
        walletNetwork: "TRC20",
        completedDate: "16-Feb-2024 3:03 PM",
        tag: "-",
    },
];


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


export const ETHEREUM_CHAIN_TABLE_COLUMNS = [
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
    {
      id: "transactionId",
      accessorFn: (row: any) => row.transactionId,
      header: "Transaction ID",
      cell: (info: any) => (
        <TransactionIdCell transactionId={info.getValue() || "-"} />
      ),
      isSortable: true,
    },
    {
      id: "beneficiary",
      accessorFn: (row: any) => row.beneficiary,
      header: "Beneficiary",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "amount",
      accessorFn: (row: any) => row.amount,
      header: "Amount",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "debitCredit",
      accessorFn: (row: any) => row.debitCredit,
      header: "Debit/Credit",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "currency",
      accessorFn: (row: any) => row.currency,
      header: "Currency",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "walletNetwork",
      accessorFn: (row: any) => row.walletNetwork,
      header: "Wallet Network",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "completedDate",
      accessorFn: (row: any) => row.completedDate,
      header: "Completed Date",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "tag",
      accessorFn: (row: any) => row.tag,
      header: "Tag",
      cell: (info: any) => info.getValue() as string,
      isSortable: true,
    },
  ];

