"use client";

import { Box, IconButton } from "@mui/material";
import ChipStatus from "@root/components/chips/Chip";
import { EyeIcon } from "@root/components/icons";
import { LinkIconTable } from "@root/images";
import Image from "next/image";
import type { AllCryptoAccountsTableDataItem, CryptoStatusType } from "./crypto.interface";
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

export const CRYPTO_ACCOUNT_REQUESTS_TABS_ARRAY = [
  { name: "All" },
  { name: "Pending" },
  { name: "Approved" },
  { name: "Rejected" }
];

export const ALL_CRYPTO_REQUESTS_STATIC_DATA: AllCryptoAccountsTableDataItem[] = [
  {
    id: 1,
    requestId: "WAL235673",
    clientName: "Jenny Wilson",
    network: "ERC and TRC",
    cryptoStatus: "Pending",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "-",
    notes: "To manage crypto assets.",
  },
  {
    id: 2,
    requestId: "WAL235673",
    clientName: "Emma Watson",
    network: "ERC and TRC",
    cryptoStatus: "Rejected",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
    rejectionReason: "Incomplete KYC document",
  },
  {
    id: 3,
    requestId: "WAL235673",
    clientName: "Jimmy Wilson",
    network: "ERC and TRC",
    cryptoStatus: "Approved",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
    accountDetails: {
      walletAddress: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
      network: "Ethereum (ERC20)",
      serviceProvider: "Binance",
    }
  },
  {
    id: 4,
    requestId: "WAL235673",
    clientName: "Raiden Yeager",
    network: "ERC and TRC",
    cryptoStatus: "Approved",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
  },
  {
    id: 5,
    requestId: "WAL235673",
    clientName: "William Johns",
    network: "TRC20",
    cryptoStatus: "Pending",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "-",
  },
  {
    id: 6,
    requestId: "WAL235673",
    clientName: "Jimm Carry",
    network: "ERC20",
    cryptoStatus: "Approved",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
  },
  {
    id: 7,
    requestId: "WAL235673",
    clientName: "John Doe",
    network: "TRC20",
    cryptoStatus: "Rejected",
    submittedOn: "11-24-2025 9:32 AM",
    approvalRejectionDate: "11-24-2025 9:32 AM",
  },
  // Demonstration pagination
  { id: 8, requestId: "WAL235673", clientName: "Client Eight", network: "ERC and TRC", cryptoStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
  { id: 9, requestId: "WAL235673", clientName: "Client Nine", network: "ERC and TRC", cryptoStatus: "Approved", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 10, requestId: "WAL235673", clientName: "Client Ten", network: "ERC and TRC", cryptoStatus: "Rejected", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 11, requestId: "WAL235673", clientName: "Client Eleven", network: "ERC and TRC", cryptoStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
  { id: 12, requestId: "WAL235673", clientName: "Client Twelve", network: "ERC and TRC", cryptoStatus: "Approved", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 13, requestId: "WAL235673", clientName: "Client Thirteen", network: "ERC and TRC", cryptoStatus: "Rejected", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 14, requestId: "WAL235673", clientName: "Client Fourteen", network: "ERC and TRC", cryptoStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
  { id: 15, requestId: "WAL235673", clientName: "Client Fifteen", network: "ERC and TRC", cryptoStatus: "Approved", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 16, requestId: "WAL235673", clientName: "Client Sixteen", network: "ERC and TRC", cryptoStatus: "Rejected", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 17, requestId: "WAL235673", clientName: "Client Seventeen", network: "ERC and TRC", cryptoStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
  { id: 18, requestId: "WAL235673", clientName: "Client Eighteen", network: "ERC and TRC", cryptoStatus: "Approved", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 19, requestId: "WAL235673", clientName: "Client Nineteen", network: "ERC and TRC", cryptoStatus: "Rejected", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "11-24-2025 9:32 AM" },
  { id: 20, requestId: "WAL235673", clientName: "Client Twenty", network: "ERC and TRC", cryptoStatus: "Pending", submittedOn: "11-24-2025 9:32 AM", approvalRejectionDate: "-" },
];

export const PAGINATION_ITEMS_PER_PAGE_OPTIONS = [10, 11, 25, 50];

const STATUS_CHIP_STYLES: Record<
  CryptoStatusType,
  { backgroundColor: string; textColor: string }
> = {
  Pending: { backgroundColor: "#FFFBE6", textColor: "#F79009" },
  Rejected: { backgroundColor: "#FEF3F2", textColor: "#F04438" },
  Approved: { backgroundColor: "#ECFDF3", textColor: "#039855" },
};

export function renderStatusChip(status: CryptoStatusType): JSX.Element {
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
  onViewRequest?: (row: AllCryptoAccountsTableDataItem) => void
): any => [
    {
      id: "requestId",
      accessorFn: (row: AllCryptoAccountsTableDataItem) => row?.requestId ?? "-",
      header: "Request ID",
      cell: (info: any) => info.row.original?.requestId ?? "-",
      isSortable: true,
    },
    {
      id: "clientName",
      accessorFn: (row: AllCryptoAccountsTableDataItem) => row?.clientName ?? "-",
      header: "Client Name",
      cell: (info: any) => info.row.original?.clientName ?? "-",
      isSortable: true,
    },
    {
      id: "networks",
      accessorFn: (row: AllCryptoAccountsTableDataItem) => row?.network ?? "-",
      header: "Network",
      cell: (info: any) => info.row.original?.network ?? "-",
      isSortable: true,
    },
    {
      id: "cryptoStatus",
      accessorFn: (row: AllCryptoAccountsTableDataItem) => row?.cryptoStatus ?? "-",
      header: "Wallet Status",
      cell: (info: any) => {
        const status = info.row.original?.cryptoStatus as CryptoStatusType | undefined;
        return status ? renderStatusChip(status) : "-";
      },
      isSortable: true,
    },
    {
      id: "submittedOn",
      accessorFn: (row: AllCryptoAccountsTableDataItem) => row?.submittedOn ?? "-",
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
      accessorFn: (row: AllCryptoAccountsTableDataItem) => row?.approvalRejectionDate ?? "-",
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
        const row = info.row.original as AllCryptoAccountsTableDataItem;
        const showExternalLink = row?.cryptoStatus === "Approved";
        return (
          <Box display="flex" alignItems="center" justifyContent="center" gap={0.5} width="100%">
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
            {showExternalLink && (
              <IconButton
                size="small"
                aria-label="Open external"
                onClick={(e) => {
                  e.stopPropagation();
                }}
                sx={{ color: "grayscale.600" }}
              >
                {/* <LinkIcon width="20px" height="20px" iconColor="grayscale.600" /> */}
                <Image src={LinkIconTable} width={20} height={20} alt="Link" />
              </IconButton>
            )}
          </Box>
        );
      },
      isSortable: false,
    },
  ];

export const NETWORK_OPTIONS = [
  { _id: "1", label: "ERC20" },
  { _id: "2", label: "TRC20" },
  { _id: "3", label: "BEP20" },
];