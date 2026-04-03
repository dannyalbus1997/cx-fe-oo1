"use client";
import { ChipStatus, CustomTypography } from "@root/components";
import { formatDate } from "@root/sections/app/accounts/Tabs/all-accounts-table/all-accounts-table.data";
import type { DropdownOptionI } from "@root/components/dropdown-button/dropdown-button.interface";
import { extractShortId } from "@root/utils";

const getStatusType = (status: string) => {
  switch (status?.toLowerCase()) {
    case "completed":
    case "approved":
      return "success";

    case "pending":
    case "in_progress":
    case "inprogress":
      return "warning";

    case "on_hold":
    case "onhold":
      return "default";

    case "rejected":
    case "failed":
      return "error";

    default:
      return "default";
  }
};

const formatStatusLabel = (status: string) => {
  if (!status) return "-";

  const statusLower = status.toLowerCase();

  switch (statusLower) {
    case "ON_HOLD":
      return "On Hold";
    case "IN_PROGRESS":
      return "Inprogress";
    case "COMPLETED":
      return "Completed";
    case "ACCEPTED":
      return "Accepted";
    case "REJECTED":
      return "Rejected";
    case "FAILED":
      return "Failed";
    default:
      return status
        .replace(/_/g, " ")
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ");
  }
};

const getCurrencySymbol = (currencyCode?: string): string => {
  if (currencyCode === "GBP") return "£";
  if (currencyCode === "EUR") return "€";
  return "$";
};

export const ACCOUNT_TABLE_COLUMNS: any = (onTransactionClick?: (row: any) => void, onNavigateToAccount?: (transactionId: string) => void, currencyCode?: string) => [
  {
    id: "transactionId",
    accessorFn: (row: any) => row?.id,
    header: "Transaction ID",
    cell: (info: any) => (
      <CustomTypography
        onClick={(e: React.MouseEvent) => {
          e.stopPropagation();
          const status = info?.row?.original?.status;
          const transactionId = info?.row?.original?.id;

          if (status === "ON_HOLD") {
            onNavigateToAccount?.(transactionId);
          } else {
            onTransactionClick?.(info?.row?.original?.id);
          }
        }}
        customStyles={{
          color: "primary.800",
          textDecoration: "none",
          cursor: "pointer",
          "&:hover": {
            color: "primary.dark",
          },
        }}
      >
        {extractShortId(info?.getValue() as string)}
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "transferDirection",
    accessorFn: (row: any) => row?.transferDirection,
    header: "Transfer Direction",
    cell: (info: any) => <CustomTypography customStyles={{ textTransform: "capitalize" }}>{info?.getValue() as string ?? "N/A"}</CustomTypography>,
    isSortable: true,
  },
  {
    id: "name",
    accessorFn: (row: any) => row?.name,
    header: "Name",
    cell: (info: any) => <CustomTypography customStyles={{ textTransform: "capitalize" }}>{info?.getValue() as string ?? "N/A"}</CustomTypography>,
    isSortable: true,
  },
  {
    id: "accountNo",
    accessorFn: (row: any) => row?.accountNo,
    header: "Account no/IBAN",
    cell: (info: any) => info?.getValue() as string ?? "N/A",
    isSortable: true,
  },
  {
    id: "amount",
    accessorFn: (row: any) => row?.amount,
    header: "Amount",
    cell: ({ row }: any) => {
      const value = row?.original?.amount || "0";
      const currencySymbol = getCurrencySymbol(currencyCode);

      const numericValue = Number(value?.toString()?.replace(/[^0-9.-]+/g, ""));

      return (
        <CustomTypography
          customStyles={{
            color: numericValue >= 0 ? "success.main" : "error.main",
            fontWeight: 600,
          }}
        >
          {value ? `${currencySymbol}${value}` : "N/A"}
        </CustomTypography>
      );
    },
    isSortable: true,
  },
  {
    id: "status",
    accessorFn: (row: any) => row?.status,
    header: "Status",
    cell: ({ row }: any) => (
      <ChipStatus
        label={formatStatusLabel(row?.original?.status)}
        type={getStatusType(row?.original?.status)}
        isCapital={false}
      />
    ),
    isSortable: true,
  },
  {
    id: "createdDate",
    accessorFn: (row: any) => row?.createdAt,
    header: "Created Date",
    cell: (info: any) => formatDate(info?.getValue()),
    isSortable: true,
  },
  {
    id: "closingBalance",
    accessorFn: (row: any) => row?.closingBalance,
    header: "Closing Balance",
    cell: (info: any) => {
      const value = info.getValue() as string;
      const currencySymbol = getCurrencySymbol(currencyCode);
      return value ? `${currencySymbol}${value}` : "N/A";
    },
    isSortable: true,
  },
];

export const getDropdownOptions = (
  handleDownloadExcel: (closeMenu: () => void) => void,
  handleDownloadPDF: (closeMenu: () => void) => void
): DropdownOptionI[] => [
  {
    id: 1,
    title: "Download Excel",
    handleClick: handleDownloadExcel,
  },
  {
    id: 2,
    title: "Download PDF",
    handleClick: handleDownloadPDF,
  },
];