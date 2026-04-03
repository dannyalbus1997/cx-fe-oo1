"use client";

import React from "react";
import { Checkbox } from "@mui/material";
import { CustomTypography } from "@root/components";

export interface AddCaseTransactionRow {
  id?: string | number;
  transactionId: string;
  transferType: string;
  customer: string;
  beneficiary: string;
  debitCredit: string;
  currency: string;
  amount: string;
}

const SELECT_COLUMN = {
  id: "select",
  header: (info: any) => {
    const table = info?.table;
    return (
      <Checkbox
        checked={table?.getIsAllPageRowsSelected?.() ?? false}
        indeterminate={table?.getIsSomePageRowsSelected?.() ?? false}
        onChange={table?.getToggleAllPageRowsSelectedHandler?.()}
        size="small"
        sx={{ p: 0 }}
      />
    );
  },
  cell: (info: any) => {
    const row = info?.row;
    return (
      <Checkbox
        checked={row?.getIsSelected?.() ?? false}
        onChange={row?.getToggleSelectedHandler?.()}
        size="small"
        sx={{ p: 0 }}
        onClick={(e) => e.stopPropagation()}
      />
    );
  },
  accessorFn: () => null,
  isSortable: false,
};

const COLUMN_IDS = [
  "transactionId",
  "transferType",
  "customer",
  "beneficiary",
  "debitCredit",
  "currency",
  "amount",
] as const;

const COLUMN_HEADERS: Record<(typeof COLUMN_IDS)[number], string> = {
  transactionId: "Transaction ID",
  transferType: "Transfer Type",
  customer: "Client",
  beneficiary: "Beneficiary",
  debitCredit: "Debit/Credit",
  currency: "Currency",
  amount: "Amount",
};

const DATA_COLUMNS = COLUMN_IDS.map((id) => ({
  id,
  header: (
    <CustomTypography
      variant="textSm"
      customStyles={{ color: "grayscale.900", fontWeight: 600 }}
    >
      {COLUMN_HEADERS[id]}
    </CustomTypography>
  ),
  accessorFn: (row: AddCaseTransactionRow) => row[id] ?? "-",
  cell: (info: any) => (
    <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>
      {info.getValue() ?? "-"}
    </CustomTypography>
  ),
  isSortable: false,
}));

const MODAL_ONLY_IDS = [
  "transactionId",
  "transferType",
  "customer",
  "beneficiary",
] as const;

/** Columns for Add Transaction modal: Checkbox, Transaction ID, Transfer Type, Client, Beneficiary */
export const ADD_TRANSACTION_MODAL_COLUMNS: any[] = [
  SELECT_COLUMN,
  ...MODAL_ONLY_IDS.map((id) => ({
    id,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        {COLUMN_HEADERS[id]}
      </CustomTypography>
    ),
    accessorFn: (row: AddCaseTransactionRow) => row[id] ?? "-",
    cell: (info: any) => (
      <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>
        {info.getValue() ?? "-"}
      </CustomTypography>
    ),
    isSortable: false,
  })),
];

export const ADD_CASE_TRANSACTIONS_COLUMNS: any[] = [
  SELECT_COLUMN,
  ...DATA_COLUMNS,
];
