import React from "react";
import { CustomTypography } from "@root/components";

export interface AttachedTransaction {
  id: string;
  status: string;
  description: string;
  counterParty: string;
  type: string;
  transferType: string;
  amount: string;
}

export const ATTACHED_TRANSACTIONS_COLUMNS = [
  {
    id: "id",
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Transaction ID
      </CustomTypography>
    ),
    accessorFn: (row: AttachedTransaction) => row.id,
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{
          color: "primary.main",
          cursor: "pointer",
        }}
      >
        {info.getValue()}
      </CustomTypography>
    ),
    isSortable: false,
  },
  {
    id: "type",
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Transaction Type
      </CustomTypography>
    ),
    accessorFn: (row: AttachedTransaction) => row.status,
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "client",
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Client
      </CustomTypography>
    ),
    accessorFn: (row: AttachedTransaction) => row.description,
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue()}
      </CustomTypography>
    ),
    isSortable: false,
  },
  {
    id: "beneficiary",
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Beneficiary
      </CustomTypography>
    ),
    accessorFn: (row: AttachedTransaction) => row.counterParty,
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue()}
      </CustomTypography>
    ),
    isSortable: false,
  },
  {
    id: "transactionType",
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Debit/Credit
      </CustomTypography>
    ),
    accessorFn: (row: AttachedTransaction) => row.type,
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue()}
      </CustomTypography>
    ),
    isSortable: false,
  },
  {
    id: "transferType",
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Currency
      </CustomTypography>
    ),
    accessorFn: (row: AttachedTransaction) => row.transferType,
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue()}
      </CustomTypography>
    ),
    isSortable: false,
  },
  {
    id: "amount",
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Amount
      </CustomTypography>
    ),
    accessorFn: (row: AttachedTransaction) => row.amount,
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue()}
      </CustomTypography>
    ),
    isSortable: false,
  },
];
