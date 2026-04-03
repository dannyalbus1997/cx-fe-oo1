import ChipStatus from "@root/components/chips/Chip";
// import { AllAccountsTableDataItem } from "./all-accounts-table.interface";
import { Box, Tooltip } from "@mui/material";
import {
  CompanyComplianceStatus,
  CompanyStatus,
  SumsubVerificationStatus,
} from "@root/enums/setting-tab.enums";
import { paths } from "@root/path";
import dayjs from "dayjs";
import Link from "next/link";
import { WarningIcon } from "@root/components";

type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

export const statusChipMap: Record<string, { label?: string; type: ChipType }> =
  {
    [CompanyStatus.ACTIVE.toLowerCase()]: { label: "Active", type: "success" },
    [CompanyStatus.UNDER_REVIEW.toLowerCase()]: {
      label: "Under Review",
      type: "info",
    },
    [CompanyStatus.FREEZING_ORDER.toLowerCase()]: {
      label: "Freezing Order",
      type: "info",
    },
    [CompanyStatus.BLOCKED.toLowerCase()]: { label: "Blocked", type: "error" },
    [CompanyStatus.OFFBOARDED.toLowerCase()]: {
      label: "Offboarded",
      type: "warning",
    },
    [CompanyStatus.LEAD.toLowerCase()]: { label: "Lead", type: "info" },
    [CompanyStatus.APPLICATION_APPROVED.toLowerCase()]: {
      label: "Application Approved",
      type: "success",
    },
    [CompanyStatus.APPLICATION_REJECTED.toLowerCase()]: {
      label: "Application Rejected",
      type: "error",
    },
  };

export const sumsubChipMap: Record<string, { label?: string; type: ChipType }> =
  {
    [SumsubVerificationStatus.CREATED]: { label: "Created", type: "info" },
    [SumsubVerificationStatus.UNDER_REVIEW]: {
      label: "Under Review",
      type: "warning",
    },
    [SumsubVerificationStatus.APPROVED]: { label: "Approved", type: "success" },
    [SumsubVerificationStatus.ACTION_REQUIRED]: {
      label: "Action Required",
      type: "warning",
    },
    [SumsubVerificationStatus.REJECTED]: { label: "Rejected", type: "error" },
    [SumsubVerificationStatus.COMPLETED]: {
      label: "Completed",
      type: "success",
    },
    [SumsubVerificationStatus.PENDING]: { label: "Pending", type: "warning" },
  };

export const complianceChipMap: Record<
  string,
  { label?: string; type: ChipType }
> = {
  [CompanyComplianceStatus.NOT_STARTED.toLowerCase()]: {
    label: "Not Started",
    type: "error",
  },
  [CompanyComplianceStatus.SCREENING.toLowerCase()]: {
    label: "Screening",
    type: "warning",
  },
  [CompanyComplianceStatus.APPROVED.toLowerCase()]: {
    label: "Approved",
    type: "success",
  },
  [CompanyComplianceStatus.AWAITING_CUSTOMER_RESPONSE.toLowerCase()]: {
    label: "Awaiting Customer Response",
    type: "info",
  },
};

export const renderChip = (
  value: string,
  map: Record<string, { label?: string; type: ChipType }>,
): JSX.Element => {
  const key = value?.toLowerCase?.() ?? "";
  const config = map[key] ?? { type: "default", label: value };
  return (
    <ChipStatus label={config.label ?? value} type={config.type} size="small" />
  );
};

// Format date to "MM-DD-YYYY h:mm A" format (like "11-24-2025 9:32 AM")
export const formatDate = (
  dateValue: string | Date | null | undefined,
): string => {
  if (!dateValue) return "-";

  try {
    const date = dayjs(dateValue);
    if (!date.isValid()) return "-";

    return date.format("MM-DD-YYYY h:mm A");
  } catch {
    return "-";
  }
};

export const ALL_ACCOUNTS_TABLE_DATA: any = [
  {
    id: 1,
    status: "Active",
    clientName: "ABC Crypto Ltd",
    userId: "123",
    userType: "Company Owner",
    country: "USA",
    sumsubStatus: "Not Started",
    ComplianceStatus: "Not Started",
    riskType: "Low",
    partnerBank: "-",
    compliancePerson: "-",
    accountManager: "Joe Admin",
    createdDate: "11-24-2025 9:32 AM",
    approvalDate: "-",
    updatedAt: "16-Feb-2024 3:03 PM",
  },
  {
    id: 2,
    status: "Under Review",
    clientName: "Global Pay Ltd",
    userId: "231",
    userType: "Company Owner",
    country: "Canada",
    sumsubStatus: "Rejected",
    ComplianceStatus: "Screening",
    riskType: "Medium",
    partnerBank: "-",
    compliancePerson: "jenny williams",
    accountManager: "Joe Admin",
    createdDate: "11-24-2025 9:32 AM",
    approvalDate: "-",
    updatedAt: "16-Feb-2024 3:03 PM",
  },
  {
    id: 3,
    status: "Freezing  Order",
    clientName: "FinEdge Ltd",
    userId: "234",
    userType: "Company Owner",
    country: "UAE",
    sumsubStatus: "Reverification Required",
    ComplianceStatus: "Completed",
    riskType: "Medium",
    partnerBank: "-",
    compliancePerson: "john willimsun",
    accountManager: "Joe Admin",
    createdDate: "11-24-2025 9:32 AM",
    approvalDate: "-",
    updatedAt: "16-Feb-2024 3:03 PM",
  },
  {
    id: 4,
    status: "Blocked",
    clientName: "FastRemit Ltd",
    userId: "365",
    userType: "Company Owner",
    country: "UK",
    sumsubStatus: "Rejected",
    ComplianceStatus: "Approved",
    riskType: "Low",
    partnerBank: "-",
    compliancePerson: "john willimsun",
    accountManager: "Joe Admin",
    createdDate: "11-24-2025 9:32 AM",
    approvalDate: "16-Feb-2025 3:03 PM",
    updatedAt: "16-Feb-2024 3:03 PM",
  },
  {
    id: 5,
    status: "Offboarded",
    clientName: "HyperTrade Ltd",
    userId: "458",
    userType: "Company Owner",
    country: "Nigeria",
    sumsubStatus: "Approved",
    ComplianceStatus: "Awaiting Customer Response",
    riskType: "High",
    partnerBank: "-",
    compliancePerson: "john willimsun",
    accountManager: "Joe Admin",
    createdDate: "11-24-2025 9:32 AM",
    approvalDate: "-",
    updatedAt: "16-Feb-2024 3:03 PM",
  },
];

export const ALL_TABLE_COLUMNS: any = [
  {
    id: "companyAccountStatus",
    accessorFn: (row: any) =>
      row?.companyAccountStatus || row?.companyAccountStatus || "-",
    header: "Status",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const value = originalRow?.companyAccountStatus || info.getValue() || "-";
      return renderChip(value, statusChipMap);
    },
    isSortable: true,
  },
  {
    id: "clientName",
    accessorFn: (row: any) => row?.name || "-",
    header: "Client Name",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const value = originalRow?.name || "-";
      return (
        <Link
          style={{ textDecoration: "none" }}
          href={`${paths.clientDetails.base}?clientId=${originalRow?.id}&source=accounts`}
        >
          {value}
        </Link>
      );
    },
    isSortable: true,
  },
  {
    id: "userId",
    accessorFn: (row: any) => row?.primaryUser?.id || "-",
    header: "User ID",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const userId = originalRow?.primaryUser?.id || "-";

      if (!userId || userId === "-") return "-";

      const userIdStr = String(userId);
      const truncated =
        userIdStr.length > 8 ? `${userIdStr.slice(0, 8)}...` : userIdStr;

      return (
        <Tooltip arrow placement="bottom" title={userIdStr}>
          <span>{truncated}</span>
        </Tooltip>
      );
    },
    isSortable: true,
  },
  {
    id: "userType",
    accessorFn: (row: any) => {
      const firstName = row?.primaryUser?.firstName ?? "";
      const lastName = row?.primaryUser?.lastName ?? "";
      const fullName = `${firstName} ${lastName}`.trim();
      return fullName || row?.primaryUser?.email || "-";
    },
    header: "Primary User",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const firstName = originalRow?.primaryUser?.firstName ?? "";
      const lastName = originalRow?.primaryUser?.lastName ?? "";
      const fullName = `${firstName} ${lastName}`.trim();
      return fullName || originalRow?.primaryUser?.email || "-";
    },
    isSortable: true,
  },
  {
    id: "country",
    accessorFn: (row: any) => row?.country || "-",
    header: "Country",
    cell: (info: any) => {
      const originalRow = info.row.original;
      return originalRow?.country || "-";
    },
    isSortable: true,
  },
  {
    id: "sumsubStatus",
    accessorFn: (row: any) => row?.primaryUser?.sumsubVerificationStatus || "-",
    header: "Sumsub Status",
    cell: (info: any) => {
      const originalRow = info.row.original || "-";
      const value = originalRow?.primaryUser?.sumsubVerificationStatus || "-";
      const reason = originalRow?.primaryUser?.reason?.note || "";
      return (
        <Box display="flex" alignItems="center" gap={1}>
          {value && value !== "-" ? (
            <>
              {renderChip(value as string, sumsubChipMap)}
              {reason && (
                <Tooltip arrow placement="top" title={reason}>
                  <Box
                    component="span"
                    sx={{
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                    }}
                  >
                    <WarningIcon iconColor="neutral.400" width="22px" height="22px" />
                  </Box>
                </Tooltip>
              )}
            </>
          ) : (
            "-"
          )}
        </Box>
      );
    },
    isSortable: true,
  },
  {
    id: "ComplianceStatus",
    accessorFn: (row: any) => row?.complianceStatus || "-",
    header: "Compliance Status",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const value = originalRow?.complianceStatus || "-";
      return (
        <>{value ? renderChip(value as string, complianceChipMap) : "-"} </>
      );
    },
    isSortable: true,
  },
  {
    id: "riskType",
    accessorFn: (row: any) => row?.riskType || "-",
    header: "Risk Type",
    cell: (info: any) => {
      const originalRow = info.row.original;
      return originalRow?.riskType || "-";
    },
    isSortable: true,
  },
  {
    id: "serviceProvider",
    accessorFn: (row: any) => row?.serviceProvider || "-",
    header: "Service Provider",
    cell: (info: any) => {
      const originalRow = info.row.original;
      return originalRow?.serviceProvider || "-";
    },
    isSortable: true,
  },
  {
    id: "compliancePerson",
    accessorFn: (row: any) => {
      const firstName = row?.complianceUser?.firstName ?? "";
      const lastName = row?.complianceUser?.lastName ?? "";
      const fullName = `${firstName} ${lastName}`.trim();
      return fullName || row?.complianceUser?.email || "-";
    },
    header: "Compliance Person",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const firstName = originalRow?.complianceUser?.firstName ?? "";
      const lastName = originalRow?.complianceUser?.lastName ?? "";
      const fullName = `${firstName} ${lastName}`.trim();
      return fullName || originalRow?.complianceUser?.email || "-";
    },
    isSortable: true,
  },
  {
    id: "accountManager",
    accessorFn: (row: any) => {
      const firstName = row?.accountManager?.firstName ?? "";
      const lastName = row?.accountManager?.lastName ?? "";
      const fullName = `${firstName} ${lastName}`.trim();
      return fullName || row?.accountManager?.email || "-";
    },
    header: "Account Manager",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const firstName = originalRow?.accountManager?.firstName ?? "";
      const lastName = originalRow?.accountManager?.lastName ?? "";
      const fullName = `${firstName} ${lastName}`.trim();
      return fullName || originalRow?.accountManager?.email || "-";
    },
    isSortable: true,
  },
  {
    id: "createdDate",
    accessorFn: (row: any) => row?.createdAt || "-",
    header: "Created Date",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const dateValue = originalRow?.createdAt || info.getValue();
      return formatDate(dateValue);
    },
    isSortable: true,
  },
  {
    id: "approvalDate",
    accessorFn: (row: any) => row?.approvedAt || row?.approvalDate || "-",
    header: "Approval Date",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const dateValue = originalRow?.approvedAt || originalRow?.approvalDate;
      return formatDate(dateValue);
    },
    isSortable: true,
  },
  {
    id: "updatedAt",
    accessorFn: (row: any) => row?.updatedAt || "-",
    header: "Updated At",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const dateValue = originalRow?.updatedAt;
      return formatDate(dateValue);
    },
    isSortable: true,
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
