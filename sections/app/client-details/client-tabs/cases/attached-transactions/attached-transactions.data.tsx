import React from "react";
import { ChipStatus, CustomTypography } from "@root/components";

type ChipType = "default" | "success" | "warning" | "error" | "info" | "inherit";

const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
  completed: { label: "Completed", type: "success" },
  "pending compliance": { label: "Pending Compliance", type: "warning" },
  "pending sp": { label: "Pending SP", type: "info" },
  "pending clearance": { label: "Pending Clearance", type: "info" },
  declined: { label: "Declined", type: "error" },
  "on hold compliance": { label: "On Hold Compliance", type: "default" },
};

const renderStatusChip = (value: string) => {
  const key = value?.toLowerCase?.() ?? "";
  const config = statusChipMap[key] ?? { type: "default" as ChipType, label: value };
  return (
    <ChipStatus
      label={config.label ?? value}
      type={config.type}
      size="small"
      shape="fullRounded"
    />
  );
};

export interface AttachedTransaction {
  id: string;
  status: string;
  description: string;
  counterParty: string;
  type: string;
  transferType: string;
  amount: string;
}

export const ATTACHED_TRANSACTIONS_DATA: AttachedTransaction[] = [
  {
    id: "IF906322",
    status: "Completed",
    description: "test test",
    counterParty: "Shahid",
    type: "Credit",
    transferType: "Incoming Funds",
    amount: "15000.00",
  },
  {
    id: "TF384072",
    status: "Completed",
    description: "TF £ 15.00 - IF906322 - 88997745 - ABC Corporations Ltd",
    counterParty: "",
    type: "Debit",
    transferType: "Incoming Funds Fee IF906322",
    amount: "15.00",
  },
];

export const ATTACHED_TRANSACTIONS_COLUMNS: any[] = [
  {
    id: "id",
    header: <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>ID</CustomTypography>,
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
    id: "status",
    header: <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
      Status
    </CustomTypography>,
    accessorFn: (row: AttachedTransaction) => row.status,
    cell: (info: any) => renderStatusChip(info.getValue()),
    isSortable: false,
  },
  {
    id: "description",
    header: <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
      Description
    </CustomTypography>,
    accessorFn: (row: AttachedTransaction) => row.description,
    cell: (info: any) => <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>{info.getValue()}</CustomTypography>,
    isSortable: false,
  },
  {
    id: "counterParty",
    header: <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
      Counter Party
    </CustomTypography>,
    accessorFn: (row: AttachedTransaction) => row.counterParty,
    cell: (info: any) => <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>{info.getValue()}</CustomTypography>,
    isSortable: false,
  },
  {
    id: "type",
    header: <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
      Type
    </CustomTypography>,
    accessorFn: (row: AttachedTransaction) => row.type,
    cell: (info: any) => <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>{info.getValue()}</CustomTypography>,
    isSortable: false,
  },
  {
    id: "transferType",
    header: <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
      Transfer Type
    </CustomTypography>,
    accessorFn: (row: AttachedTransaction) => row.transferType,
    cell: (info: any) => <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>{info.getValue()}</CustomTypography>,
    isSortable: false,
  },
  {
    id: "amount",
    header: <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
      Amount
    </CustomTypography>,
    accessorFn: (row: AttachedTransaction) => row.amount,
    cell: (info: any) => <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>{info.getValue()}</CustomTypography>,
    isSortable: false,
  },
];

