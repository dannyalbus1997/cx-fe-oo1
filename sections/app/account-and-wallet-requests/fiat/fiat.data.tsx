"use client";

import { Box, IconButton } from "@mui/material";
import ChipStatus from "@root/components/chips/Chip";
import { EyeIcon } from "@root/components/icons";
import type { AllFiatAccountsTableDataItem, AccountStatusType } from "./fiat.interface";
import { LinkIconTable } from "@root/images";
import Image from "next/image";
import Link from "next/link";
import dayjs from "dayjs";
import { CustomTypography } from "@root/components";

// Format date from ISO 8601 timestamp to "MM-DD-YYYY h:mm A" format
export const formatDate = (dateValue: string | null | undefined): string => {
  if (!dateValue) return "-";

  try {
    const date = dayjs(dateValue);
    if (!date.isValid()) return "-";

    return date.format("MM-DD-YYYY h:mm A");
  } catch {
    return "-";
  }
};

export const FIAT_ACCOUNT_REQUESTS_TABS_ARRAY = [
  { name: "All" },
  { name: "Pending" },
  { name: "Approved" },
  { name: "Rejected" }
];

export const FIAT_REQUESTS_STATIC_DATA: AllFiatAccountsTableDataItem[] = [
  {
    id: 1,
    requestId: "ACC235673",
    clientName: "Jenny Wilson",
    currency: "GBP",
    accountStatus: "Pending",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "-",
    notes: "To deposit and manage company funds.",
  },
  {
    id: 2,
    requestId: "ACC235673",
    clientName: "Emma Watson",
    currency: "GBP",
    accountStatus: "Rejected",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
    notes: "Insufficient documentation.",
    rejectionReason: "The request was not approved",
  },
  {
    id: 3,
    requestId: "ACC235673",
    clientName: "Jimmy Wilson",
    currency: "GBP",
    accountStatus: "Approved",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
    notes: "Verified.",
    accountDetails: {
      accountNumber: "23334144331",
      iban: "GB29 NWBK 6016 1331 9268 19",
      swiftBic: "COB541",
      sortCode: "601613",
      serviceProvider: "Openpayd",
    },
  },
  {
    id: 4,
    requestId: "ACC235673",
    clientName: "Raiden Yeager",
    currency: "GBP",
    accountStatus: "Approved",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
  },
  {
    id: 5,
    requestId: "ACC235673",
    clientName: "William Johns",
    currency: "EUR",
    accountStatus: "Pending",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "-",
    notes: "To expand business in Europe.",
  },
  {
    id: 6,
    requestId: "ACC235673",
    clientName: "Jimm Carry",
    currency: "EUR",
    accountStatus: "Approved",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
  },
  {
    id: 7,
    requestId: "ACC235673",
    clientName: "John Doe",
    currency: "EUR",
    accountStatus: "Rejected",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
  },
  { id: 8, requestId: "ACC235673", clientName: "Client Eight", currency: "GBP", accountStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
  { id: 9, requestId: "ACC235673", clientName: "Client Nine", currency: "EUR", accountStatus: "Approved", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 10, requestId: "ACC235673", clientName: "Client Ten", currency: "GBP", accountStatus: "Rejected", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 11, requestId: "ACC235673", clientName: "Client Eleven", currency: "EUR", accountStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
  { id: 12, requestId: "ACC235673", clientName: "Client Twelve", currency: "GBP", accountStatus: "Approved", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 13, requestId: "ACC235673", clientName: "Client Thirteen", currency: "EUR", accountStatus: "Rejected", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 14, requestId: "ACC235673", clientName: "Client Fourteen", currency: "GBP", accountStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
  { id: 15, requestId: "ACC235673", clientName: "Client Fifteen", currency: "EUR", accountStatus: "Approved", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 16, requestId: "ACC235673", clientName: "Client Sixteen", currency: "GBP", accountStatus: "Rejected", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 17, requestId: "ACC235673", clientName: "Client Seventeen", currency: "EUR", accountStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
  { id: 18, requestId: "ACC235673", clientName: "Client Eighteen", currency: "GBP", accountStatus: "Approved", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 19, requestId: "ACC235673", clientName: "Client Nineteen", currency: "EUR", accountStatus: "Rejected", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 20, requestId: "ACC235673", clientName: "Client Twenty", currency: "GBP", accountStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
  { id: 21, requestId: "ACC235673", clientName: "Client Twenty-One", currency: "EUR", accountStatus: "Approved", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 22, requestId: "ACC235673", clientName: "Client Twenty-Two", currency: "GBP", accountStatus: "Rejected", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
];

export const PAGINATION_ITEMS_PER_PAGE_OPTIONS = [10, 11, 25, 50];

const STATUS_CHIP_STYLES: Record<
  AccountStatusType,
  { backgroundColor: string; textColor: string }
> = {
  Pending: { backgroundColor: "#FFFBE6", textColor: "#F79009" },
  Rejected: { backgroundColor: "#FEF3F2", textColor: "#F04438" },
  Approved: { backgroundColor: "#ECFDF3", textColor: "#039855" },
};

export function renderStatusChip(status: AccountStatusType): JSX.Element {
  const style = STATUS_CHIP_STYLES[status] ?? STATUS_CHIP_STYLES.Pending;
  return (
    <ChipStatus
      label={status}
      size="small"
      shape="pill"
      backgroundColor={style.backgroundColor}
      textColor={style.textColor}
      sx={{ borderRadius: "9999px" }}
    />
  );
}

export const getColumns = (
  onViewRequest?: (row: AllFiatAccountsTableDataItem) => void
): any => [
    {
      id: "requestId",
      accessorFn: (row: AllFiatAccountsTableDataItem) => row?.requestId ?? "-",
      header: "Request ID",
      cell: (info: any) => info.row.original?.requestId ?? "-",
      isSortable: true,
    },
    {
      id: "clientName",
      accessorFn: (row: AllFiatAccountsTableDataItem) => row?.clientName ?? "-",
      header: "Client Name",
      cell: (info: any) => info.row.original?.clientName ?? "-",
      isSortable: true,
    },
    {
      id: "currency",
      accessorFn: (row: AllFiatAccountsTableDataItem) => row?.currency ?? "-",
      header: "Currency",
      cell: (info: any) => info.row.original?.currency ?? "-",
      isSortable: true,
    },
    {
      id: "accountStatus",
      accessorFn: (row: AllFiatAccountsTableDataItem) => row?.accountStatus ?? "-",
      header: "Account Status",
      cell: (info: any) => {
        const status = info.row.original?.accountStatus as AccountStatusType | undefined;
        return status ? renderStatusChip(status) : "-";
      },
      isSortable: true,
    },
    {
      id: "submittedOn",
      accessorFn: (row: AllFiatAccountsTableDataItem) => row?.submittedOn ?? "-",
      header: "Submitted On",
      cell: (info: any) => {
        const value = info.row.original?.submittedOn;
        if (!value || value === "-") {
          return "-";
        }
        const date = dayjs(value);
        if (!date.isValid()) {
          return "-";
        }
        return (
          <CustomTypography fontWeight={600} variant="body1">
            {date.format("MM-DD-YYYY")}
            <CustomTypography component="p" variant="caption">
              {date.format("h:mm A")}
            </CustomTypography>
          </CustomTypography>
        );
      },
      isSortable: true,
    },
    {
      id: "approvalRejectionDate",
      accessorFn: (row: AllFiatAccountsTableDataItem) => row?.approvalRejectionDate ?? "-",
      header: "Approval/Rejection Date",
      cell: (info: any) => {
        const value = info.row.original?.approvalRejectionDate;
        if (!value || value === "-") {
          return "-";
        }
        const date = dayjs(value);
        if (!date.isValid()) {
          return "-";
        }
        return (
          <CustomTypography fontWeight={600} variant="body1">
            {date.format("MM-DD-YYYY")}
            <CustomTypography component="p" variant="caption">
              {date.format("h:mm A")}
            </CustomTypography>
          </CustomTypography>
        );
      },
      isSortable: true,
    },
    {
      id: "actions",
      accessorFn: () => "",
      header: "Actions",
      cell: (info: any) => {
        const row = info.row.original as AllFiatAccountsTableDataItem;
        const showExternalLink = row?.accountStatus === "Approved";
        return (
          <Box display="flex" alignItems="flex-end" justifyContent="center" gap={0.5} width="100%">
            <IconButton
              size="small"
              aria-label="View details"
              onClick={(e) => {
                e.stopPropagation();
                onViewRequest?.(row);
              }}
              sx={{ color: "grayscale.600" }}
            >
              <EyeIcon width="20px" height="20px" iconColor="grayscale.600" />
            </IconButton>
            {showExternalLink && (() => {
              const clientId = row?.clientId ?? row?.companyId;
              if (!clientId) return null;
              return (
                <IconButton
                  component={Link}
                  href={`/client-details?clientId=${encodeURIComponent(clientId)}&source=accounts&tab=2`}
                  // href={`/client-details?clientId=${encodeURIComponent(clientId)}&source=accounts&tab=2&setShowForm=true`}
                  size="small"
                  aria-label="Open client details"
                  onClick={(e) => e.stopPropagation()}
                  sx={{ color: "grayscale.600" }}
                >
                  <Image src={LinkIconTable} width={20} height={20} alt="Link" />
                </IconButton>
              );
            })()}
          </Box>
        );
      },
      isSortable: false,
    },
  ];

export const CURRENCY_OPTIONS = [
  { _id: "1", label: "EUR" },
  { _id: "2", label: "GBP" },
  { _id: "3", label: "USD" },
];