import dayjs from "dayjs";
import type { Transaction } from "./transactions-card.interface";

export const getTransactionsTableColumns = (): any[] => [
  {
    id: "createdAt",
    accessorFn: (row: Transaction) => row.createdAt,
    header: "Created",
    cell: (info: any) => {
      const date = info.getValue();
      return date ? dayjs(date).format("MM/DD/YYYY") : "-";
    },
    isSortable: false,
  },
  {
    id: "transactionId",
    accessorFn: (row: Transaction) => row.transactionId,
    header: "TID",
    cell: (info: any) => info.getValue() || "-",
    isSortable: false,
  },
  {
    id: "counterParty",
    accessorFn: (row: Transaction) => row.beneficiary,
    header: "Counter Party",
    cell: (info: any) => info.getValue() || "-",
    isSortable: false,
  },
  {
    id: "debitCredit",
    accessorFn: (row: Transaction) => row.debitCredit,
    header: "Debit/Credit",
    cell: (info: any) => info.getValue() || "-",
    isSortable: false,
  },
  {
    id: "amount",
    accessorFn: (row: Transaction) => row,
    header: "Amount",
    cell: (info: any) => {
      const row = info.getValue();
      const amount = row?.amount || "0";
      const formattedAmount = parseFloat(amount).toFixed(2);
      return `${formattedAmount}`;
    },
    isSortable: false,
  },
  {
    id: "status",
    accessorFn: (row: Transaction) => row.status,
    header: "Status",
    cell: (info: any) => info.getValue() || "-",
    isSortable: false,
  },
];

