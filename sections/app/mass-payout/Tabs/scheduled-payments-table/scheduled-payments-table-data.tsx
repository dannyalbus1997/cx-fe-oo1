"use client";
import type { MouseEvent } from "react";
import React, { useState } from "react";
import ChipStatus from "@root/components/chips/Chip";
import type { ScheduledPaymentDataItem } from "./scheduled-payments-table-interface";
import { IconButton, Menu, MenuItem, Typography } from "@mui/material";

export function mapMassPayoutRecordToRow(
  record: Record<string, unknown>,
): ScheduledPaymentDataItem {
  const id =
    typeof record.id === "number"
      ? record.id
      : parseInt(String(record.id), 10) || 0;
  const amount = record.amount ?? record.totalAmount ?? "";
  const amountStr =
    typeof amount === "number"
      ? `£ ${amount.toLocaleString("en-GB")}`
      : String(amount);
  const date = record.createdAt ?? record.scheduledAt ?? record.timeStamp ?? "";
  const dateStr =
    typeof date === "string" && date.length > 0
      ? new Date(date).toLocaleString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "";
  return {
    id,
    title: typeof record.title === "string" ? record.title : "—",
    type: typeof record.type === "string" ? record.type : "—",
    currency:
      typeof record.currencyCode === "string"
        ? record.currencyCode
        : typeof record.currency === "string"
          ? record.currency
          : "—",
    sourceAccount:
      typeof record.sourceAccount === "string"
        ? record.sourceAccount
        : record.sourceAccount !== undefined &&
            record.sourceAccount !== null &&
            typeof record.sourceAccount !== "object"
          ? String(record.sourceAccount)
          : record.sourceAccountId !== undefined &&
              record.sourceAccountId !== null
            ? String(record.sourceAccountId)
            : "—",
    method:
      typeof record.method === "string"
        ? record.method
        : record.method !== undefined &&
            record.method !== null &&
            typeof record.method !== "object"
          ? String(record.method)
          : record.transferMethodId !== undefined &&
              record.transferMethodId !== null
            ? String(record.transferMethodId)
            : "—",
    beneficiaries:
      typeof record.beneficiaries === "string"
        ? record.beneficiaries
        : record.beneficiaryCount != null
          ? `${record.beneficiaryCount} beneficiary${record.beneficiaryCount === 1 ? "" : "ies"}`
          : "—",
    status: typeof record.status === "string" ? record.status : "—",
    timeStamp: dateStr,
    amount: amountStr,
  };
}
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import { EditScheduleModal } from "@root/sections/app/mass-payout/edit-schedule-modal";

type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

const statusChipMap: Record<
  string,
  {
    label?: string;
    type: ChipType;
    backgroundColor?: string;
    textColor?: string;
  }
> = {
  completed: {
    label: "Completed",
    type: "success",
    backgroundColor: "success.50",
    textColor: "success.main",
  },
  pending: {
    label: "Pending",
    type: "default",
    backgroundColor: "gray.50",
    textColor: "gray.800",
  },
  partial: {
    label: "Partial",
    type: "warning",
    backgroundColor: "warning.50",
    textColor: "warning.main",
  },
  scheduled: {
    label: "Scheduled",
    type: "info",
    backgroundColor: "info.50",
    textColor: "info.main",
  },
  failed: {
    label: "Failed",
    type: "error",
    backgroundColor: "error.50",
    textColor: "error.main",
  },
};

const typeChipMap: Record<
  string,
  {
    label?: string;
    type: ChipType;
    backgroundColor?: string;
    textColor?: string;
  }
> = {
  instant: {
    label: "Instant",
    type: "success",
    backgroundColor: "success.50",
    textColor: "success.500",
  },
  scheduled: {
    label: "Scheduled",
    type: "info",
    backgroundColor: "info.50",
    textColor: "info.500",
  },
};

const renderChip = (
  value: string,
  map: Record<
    string,
    {
      label?: string;
      type: ChipType;
      backgroundColor?: string;
      textColor?: string;
    }
  >,
): JSX.Element => {
  const key = value?.toLowerCase?.() ?? "";
  const config = map[key] ?? { type: "default", label: value };
  return (
    <ChipStatus
      label={config.label ?? value}
      type={config.type}
      size="small"
      backgroundColor={config.backgroundColor}
      textColor={config.textColor}
    />
  );
};

// Action Menu Component
const ActionMenu = ({ row }: { row: ScheduledPaymentDataItem }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const open = Boolean(anchorEl);
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = (action: string) => {
    if (action === "view") {
      router.push(`${paths.massPayout.detail}?id=${row.id}`);
    } else if (action === "edit" || action === "Schedule") {
      setIsEditModalOpen(true);
    } else {
      // Add other action handlers here
    }
    handleClose();
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
  };

  // Get menu options based on status
  const getMenuOptions = (status: string) => {
    const statusLower = status.toLowerCase();

    switch (statusLower) {
      case "completed":
        return [{ label: "View Detail", action: "view" }];
      case "pending":
        return [
          { label: "View Detail", action: "view" },
          { label: "Edit Schedule", action: "Schedule" },
          { label: "Cancel Payment", action: "cancel" },
          { label: "Disable", action: "disable" },
        ];
      case "partial":
        return [
          { label: "View Detail", action: "view" },
          { label: "Cancel Payment", action: "cancel" },
        ];
      case "scheduled":
        return [
          { label: "View Detail", action: "view" },
          { label: "Edit Schedule", action: "edit" },
          { label: "Cancel Payment", action: "cancel" },
          { label: "Disable", action: "disable" },
        ];
      case "failed":
        return [
          { label: "View Detail", action: "view" },
          { label: "Cancel Payment", action: "cancel" },
        ];
      default:
        return [{ label: "View Detail", action: "view" }];
    }
  };

  const menuOptions = getMenuOptions(row.status);

  return (
    <>
      <IconButton
        size="small"
        onClick={handleClick}
        aria-controls={open ? `menu-${row.id}` : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
      >
        <MoreVertIcon sx={{ color: "grayscale.600" }} />
      </IconButton>
      <Menu
        id={`menu-${row.id}`}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={{
          "& .MuiPaper-root": {
            borderRadius: 1,
            boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
            minWidth: 160,
          },
          "& .MuiMenuItem-root": {
            fontSize: "14px",
            padding: "8px 16px",
          },
        }}
      >
        {menuOptions.map((option) => (
          <MenuItem
            key={option.action}
            onClick={() => handleMenuItemClick(option.action)}
          >
            <Typography variant="body2" color="grayscale.800">
              {option.label}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
      <EditScheduleModal
        open={isEditModalOpen}
        onClose={handleCloseEditModal}
        rowData={row}
      />
    </>
  );
};

export const SCHEDULED_PAYMENTS_TABLE_DATA: ScheduledPaymentDataItem[] = [
  {
    id: 1,
    title: "Monthly Payroll - Team A",
    type: "Instant",
    currency: "EUR",
    sourceAccount: "Main Account ******1543 - Bank A",
    method: "SWIFT",
    beneficiaries: "John Smith (3 beneficiary)",
    status: "Completed",
    timeStamp: "28 Oct-2020, 15:47",
    amount: "€ 14824",
  },
  {
    id: 2,
    title: "Monthly Payroll - Team A",
    type: "Scheduled",
    currency: "EUR",
    sourceAccount: "Personal Account ******5276 - Bank A",
    method: "SEPA",
    beneficiaries: "John Smith (1 beneficiary)",
    status: "Pending",
    timeStamp: "28 Oct-2020, 15:47",
    amount: "€ 4513",
  },
  {
    id: 3,
    title: "Monthly Payroll - Team A",
    type: "Instant",
    currency: "GBP",
    sourceAccount: "EURO Account ******8768 - Bank B",
    method: "SWIFT",
    beneficiaries: "John Smith (1 beneficiary)",
    status: "Partial",
    timeStamp: "28 Oct-2020, 15:47",
    amount: "£ 12341",
  },
  {
    id: 4,
    title: "Monthly Payroll - Team A",
    type: "Scheduled",
    currency: "EUR",
    sourceAccount: "Main Account 2 ******9606 - Bank D",
    method: "SWIFT",
    beneficiaries: "John Smith (1 beneficiary)",
    status: "Scheduled",
    timeStamp: "28 Oct-2020, 15:47",
    amount: "€ 41232",
  },
  {
    id: 5,
    title: "Monthly Payroll - Team A",
    type: "Instant",
    currency: "GBP",
    sourceAccount: "GBP ******9656 - SEPA",
    method: "CHAPS",
    beneficiaries: "John Smith (4 beneficiary)",
    status: "Failed",
    timeStamp: "28 Oct-2020, 15:47",
    amount: "£ 8765",
  },
];

export const SCHEDULED_PAYMENTS_TABLE_COLUMNS: any = [
  {
    id: "title",
    accessorFn: (row: ScheduledPaymentDataItem) => row.title,
    header: "Title",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "type",
    accessorFn: (row: ScheduledPaymentDataItem) => row.type,
    header: "Type",
    cell: (info: any) => renderChip(info.getValue(), typeChipMap),
    isSortable: true,
  },
  {
    id: "currency",
    accessorFn: (row: ScheduledPaymentDataItem) => row.currency,
    header: "Currency",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "sourceAccount",
    accessorFn: (row: ScheduledPaymentDataItem) => row.sourceAccount,
    header: "Source Account",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "method",
    accessorFn: (row: ScheduledPaymentDataItem) => row.method,
    header: "Method",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "beneficiaries",
    accessorFn: (row: ScheduledPaymentDataItem) => row.beneficiaries,
    header: "Beneficiaries",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "status",
    accessorFn: (row: ScheduledPaymentDataItem) => row.status,
    header: "Status",
    cell: (info: any) => renderChip(info.getValue(), statusChipMap),
    isSortable: true,
  },
  {
    id: "timeStamp",
    accessorFn: (row: ScheduledPaymentDataItem) => row.timeStamp,
    header: "Time Stamp",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "amount",
    accessorFn: (row: ScheduledPaymentDataItem) => row.amount,
    header: "Amount",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "actions",
    accessorFn: (row: ScheduledPaymentDataItem) => row.id,
    header: "Actions",
    cell: (info: any) => <ActionMenu row={info.row.original} />,
    isSortable: false,
  },
];
