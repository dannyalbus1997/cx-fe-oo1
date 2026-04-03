import React from "react";
import ChipStatus from "@root/components/chips/Chip";
import { paths } from "@root/path";
import Link from "next/link";
import dayjs from "dayjs";
import { Box, Tooltip } from "@mui/material";
import { WarningIcon } from "@root/components";

type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
  lead: { label: "Lead", type: "info" },
  "with compliance": { label: "With Compliance", type: "default" },
  "with partner bank": { label: "With Partner Bank", type: "warning" },
  "application approved": { label: "Application Approved", type: "success" },
  "application rejected": { label: "Application Rejected", type: "error" },
};

const sumsubChipMap: Record<string, { label?: string; type: ChipType }> = {
  "not started": { label: "Not Started", type: "info" },
  rejected: { label: "Rejected", type: "error" },
  approved: { label: "Approved", type: "success" },
  "reverification required": {
    label: "Reverification Required",
    type: "warning",
  },
};

const complianceChipMap: Record<string, { label?: string; type: ChipType }> = {
  "not started": { label: "Not Started", type: "error" },
  screening: { label: "Screening", type: "warning" },
  completed: { label: "Completed", type: "success" },
  approved: { label: "Approved", type: "success" },
  "awaiting customer response": {
    label: "Awaiting Customer Response",
    type: "info",
  },
};

const renderChip = (
  value: string,
  map: Record<string, { label?: string; type: ChipType }>,
): JSX.Element => {
  const key = value?.toLowerCase?.() ?? "";
  const config = map[key] ?? { type: "default", label: value };
  return (
    <ChipStatus label={config.label ?? value} type={config.type} size="small" />
  );
};

export const APPLICATIONS_APPROVED_TABLE_COLUMNS: any = [
  {
    id: "status",
    accessorFn: (row: any) => row.status || "Application Approved",
    header: "Status",
    cell: (info: any) => renderChip(info.getValue(), statusChipMap),
    isSortable: true,
  },
  {
    id: "clientName",
    accessorFn: (row: any) => row.name || "-",
    header: "Client Name",
    cell: (info: any) => (
      <Link
        style={{ textDecoration: "none" }}
        href={`${paths.clientDetails.base}?clientId=${info.row.original.id}&source=onboarding`}
      >
        {info.getValue()}
      </Link>
    ),
    isSortable: true,
  },
  {
    id: "userId",
    accessorFn: (row: any) => {
      const primaryUser = row.users?.[0];
      return primaryUser?.id ? primaryUser.id.slice(0, 8) : "-";
    },
    header: "User ID",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "userType",
    accessorFn: (row: any) => {
      const primaryUser = row.users?.[0];
      return primaryUser?.userType === "CORPORATE_APP" ? "Company Owner" : primaryUser?.userType || "-";
    },
    header: "User Type",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "country",
    accessorFn: (row: any) => row.country || "-",
    header: "Country",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "sumsubStatus",
    accessorFn: (row: any) => {
      const primaryUser = row.users?.[0];
      const sumsubStatus = primaryUser?.sumsubVerificationStatus || "Not Started";
      return sumsubStatus.charAt(0).toUpperCase() + sumsubStatus.slice(1);
    },
    header: "Sumsub Status",
    cell: (info: any) => {
      const originalRow = info.row.original;
      const value = info.getValue() as string;
      const primaryUser = originalRow?.users?.[0];
      const reason = primaryUser?.reason?.note || "";
      return (
        <Box display="flex" alignItems="center" gap={1}>
          {renderChip(value, sumsubChipMap)}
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
        </Box>
      );
    },
    isSortable: true,
  },
  {
    id: "ComplianceStatus",
    accessorFn: (row: any) => row.complianceStatus || "Not Started",
    header: "Compliance Status",
    cell: (info: any) => renderChip(info.getValue(), complianceChipMap),
    isSortable: true,
  },
  {
    id: "riskType",
    accessorFn: (row: any) => row.riskType || "-",
    header: "Risk Type",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "partnerBank",
    accessorFn: (row: any) => row.partnerBankId || "-",
    header: "Partner Bank",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "compliancePerson",
    accessorFn: (row: any) => row.compliancePersonId || "-",
    header: "Compliance Person",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "accountManager",
    accessorFn: (row: any) => row.accountManagerId || "-",
    header: "Account Manager",
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: "createdDate",
    accessorFn: (row: any) => row.createdAt,
    header: "Created Date",
    cell: (info: any) => {
      const date = info.getValue();
      return date ? dayjs(date).format("MM-DD-YYYY h:mm A") : "-";
    },
    isSortable: true,
  },
  {
    id: "approvalDate",
    accessorFn: (row: any) => row.approvedAt,
    header: "Approval Date",
    cell: (info: any) => {
      const date = info.getValue();
      return date ? dayjs(date).format("MM-DD-YYYY h:mm A") : "-";
    },
    isSortable: true,
  },
  {
    id: "updatedAt",
    accessorFn: (row: any) => row.updatedAt,
    header: "Updated At",
    cell: (info: any) => {
      const date = info.getValue();
      return date ? dayjs(date).format("DD-MMM-YYYY h:mm A") : "-";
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
