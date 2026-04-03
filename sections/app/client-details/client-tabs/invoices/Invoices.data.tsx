import React from "react";
import ChipStatus from "@root/components/chips/Chip";
import { IconButton as MuiIconButton, MenuItem } from "@mui/material";
import {
  BoxLayout,
  TableIconActions,
  CustomTypography,
} from "@root/components";
import ViewTransparentIcon from "@root/assets/common/view-transparent-icon";
import ThreeDotsIcon from "@root/components/icons/ThreeDotsIcon";

type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
  paid: { label: "Paid", type: "success" },
  unpaid: { label: "Unpaid", type: "warning" },
};

const renderChip = (value: string): JSX.Element => {
  const key = value?.toLowerCase?.() ?? "";
  const config = statusChipMap[key] ?? { type: "default", label: value };
  return (
    <ChipStatus label={config.label ?? value} type={config.type} size="small" />
  );
};

export interface InvoiceDataItem {
  id: number;
  month: string;
  invoice: string;
  accountTitle: string;
  partnerBank: string;
  type: string;
  amount: string;
  status: string;
}

export const INVOICES_TABLE_DATA: InvoiceDataItem[] = [
  {
    id: 1,
    month: "December 2025",
    invoice: "INV-25-000013",
    accountTitle: "James Smith",
    partnerBank: "Clear Junction",
    type: "Onboarding Fee",
    amount: "11-24-2025 9:32 AM",
    status: "Unpaid",
  },
  {
    id: 2,
    month: "January 2025",
    invoice: "INV-25-000012",
    accountTitle: "James Smith",
    partnerBank: "Fuse",
    type: "Onboarding Fee",
    amount: "11-24-2025 9:32 AM",
    status: "Unpaid",
  },
  {
    id: 3,
    month: "February 2025",
    invoice: "INV-25-000011",
    accountTitle: "James Smith",
    partnerBank: "Satchel",
    type: "Onboarding Fee",
    amount: "11-24-2025 9:32 AM",
    status: "Paid",
  },
  {
    id: 4,
    month: "March 2025",
    invoice: "INV-25-000010",
    accountTitle: "James Smith",
    partnerBank: "Clear Bank",
    type: "Onboarding Fee",
    amount: "11-24-2025 9:32 AM",
    status: "Unpaid",
  },
  {
    id: 5,
    month: "April 2025",
    invoice: "INV-25-000009",
    accountTitle: "James Smith",
    partnerBank: "Fuse",
    type: "Onboarding Fee",
    amount: "11-24-2025 9:32 AM",
    status: "Paid",
  },
];

export const INVOICES_TABLE_COLUMNS = (
  onMarkAsPaidClick?: (invoiceNumber: string) => void,
  onViewClick?: (invoiceNumber: string) => void,
  onResendEmailClick?: (invoiceNumber: string) => void,
  onEditClick?: (invoiceId: number) => void,
): any => [
  {
    id: "month",
    accessorFn: (row: InvoiceDataItem) => row.month,
    header: "Month",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "invoice",
    accessorFn: (row: InvoiceDataItem) => row.invoice,
    header: "Invoice",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "accountTitle",
    accessorFn: (row: InvoiceDataItem) => row.accountTitle,
    header: "Account Title",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "partnerBank",
    accessorFn: (row: InvoiceDataItem) => row.partnerBank,
    header: "Partner Bank",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "type",
    accessorFn: (row: InvoiceDataItem) => row.type,
    header: "Type",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "amount",
    accessorFn: (row: InvoiceDataItem) => row.amount,
    header: "Amount",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "status",
    accessorFn: (row: InvoiceDataItem) => row.status,
    header: "Status",
    cell: (info: any) => renderChip(info.getValue()),
    isSortable: false,
  },
  {
    id: "actions",
    accessorFn: (row: InvoiceDataItem) => row,
    header: "Actions",
    cell: (info: any) => {
      const row = info.row.original;
      const isPaid = row.status.toLowerCase() === "paid";
      return (
        <BoxLayout
          customStyles={{ display: "flex", justifyContent: "flex-start" }}
        >
          {isPaid ? (
            <MuiIconButton
              onClick={() => {
                if (onViewClick) {
                  onViewClick(row.invoice);
                } else {
                  console.log("View invoice:", row.invoice);
                }
              }}
              size="small"
              sx={{ padding: "4px" }}
            >
              <ViewTransparentIcon
                width="20px"
                height="20px"
                iconColor="grayscale.700"
              />
            </MuiIconButton>
          ) : (
            <TableIconActions
              icon={
                <ThreeDotsIcon
                  width="20px"
                  height="20px"
                  iconColor="grayscale.500"
                />
              }
              selectButtonProps={{
                size: "small",
                sx: {
                  padding: "4px",
                  color: "grayscale.500",
                },
              }}
              menuProps={
                {
                  sx: {
                    "& .MuiPaper-root": {
                      borderRadius: "8px",
                      boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
                      mt: 1,
                      minWidth: "133px",
                    },
                    "& .MuiMenuItem-root": {
                      px: "16px",
                      py: "16px",
                      fontSize: "16px",
                      color: "grayscale.900",
                      "&:hover": {
                        backgroundColor: "action.hover",
                      },
                    },
                  },
                } as any
              }
            >
              <MenuItem
                onClick={() => {
                  if (onViewClick) {
                    onViewClick(row.invoice);
                  } else {
                    console.log("View invoice:", row.invoice);
                  }
                }}
              >
                <CustomTypography
                  variant="body2"
                  color="grayscale.900"
                  fontSize="16px"
                >
                  View
                </CustomTypography>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  if (onEditClick) {
                    onEditClick(row.id);
                  } else {
                    console.log("Edit:", row.invoice);
                  }
                }}
              >
                <CustomTypography
                  variant="body2"
                  color="grayscale.900"
                  fontSize="16px"
                >
                  Edit
                </CustomTypography>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  if (onResendEmailClick) {
                    onResendEmailClick(row.invoice);
                  } else {
                    console.log("Re-send Email:", row.invoice);
                  }
                }}
              >
                <CustomTypography
                  variant="body2"
                  color="grayscale.900"
                  fontSize="16px"
                >
                  Re-send Email
                </CustomTypography>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  if (onMarkAsPaidClick) {
                    onMarkAsPaidClick(row.invoice);
                  } else {
                    console.log("Mark as Paid:", row.invoice);
                  }
                }}
              >
                <CustomTypography
                  variant="body2"
                  color="grayscale.900"
                  fontSize="16px"
                >
                  Mark as Paid
                </CustomTypography>
              </MenuItem>
            </TableIconActions>
          )}
        </BoxLayout>
      );
    },
    isSortable: false,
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
