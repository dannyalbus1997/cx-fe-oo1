import { ChipStatus } from "@root/components";
import { VerificationHistoryStatus } from "@root/enums/setting-tab.enums";
import dayjs from "dayjs";

type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
  [VerificationHistoryStatus.APPROVED.toLowerCase()]: {
    label: VerificationHistoryStatus.APPROVED,
    type: "success",
  },
  [VerificationHistoryStatus.REJECTED.toLowerCase()]: {
    label: VerificationHistoryStatus.REJECTED,
    type: "error",
  },
  [VerificationHistoryStatus.REVERIFICATION_REQUIRED.toLowerCase()]: {
    label: VerificationHistoryStatus.REVERIFICATION_REQUIRED,
    type: "warning",
  },
};

const renderChip = (
  value: string,
  map: Record<string, { label?: string; type: ChipType }>
): JSX.Element => {
  const key = value?.toLowerCase?.() ?? "";
  const config = map[key] ?? { type: "default", label: value };
  return (
    <ChipStatus label={config.label ?? value} type={config.type} size="small" />
  );
};

const formatDate = (dateValue: string | Date | null | undefined): string => {
  if (!dateValue) return "-";
  
  try {
    const date = dayjs(dateValue);
    if (!date.isValid()) return "-";
    
    return date.format("DD/MM/YYYY");
  } catch (error) {
    return "-";
  }
};

export const verificationHistoryColumns = [
  {
    id: "createdAt",
    accessorFn: (row: any) => row.createdAt,
    header: "Created",
    cell: (info: any) => formatDate(info.getValue()),
    isSortable: true,
  },
  {
    id: "logName",
    accessorFn: (row: any) => row.logName || "-",
    header: "Log Name",
    cell: (info: any) => info.getValue() || "-",
    isSortable: true,
  },
  {
    id: "activity",
    accessorFn: (row: any) => row.activity,
    header: "Activity",
    cell: (info: any) => info.getValue() || "-",
    isSortable: true,
  },
  {
    id: "ipAddress",
    accessorFn: (row: any) => row.ipAddress || "-",
    header: "IP Address",
    cell: (info: any) => info.getValue() || "-",
    isSortable: true,
  },
  {
    id: "status",
    accessorFn: (row: any) => row.status,
    header: "Status",
    cell: (info: any) => renderChip(info.getValue() || "-", statusChipMap),
    isSortable: true,
  },
  {
    id: "ipCountry",
    accessorFn: (row: any) => row.ipCountry || "-",
    header: "IP Country",
    cell: (info: any) => info.getValue() || "-",
    isSortable: true,
  },
];

export const verificationHistory = [
  {
    id: 1,
    created: "2024-01-01",
    logName: "Verification",
    activity: "Verification",
    ipAddress: "192.168.1.1",
    status: "Reverification Required",
    ipCountry: "United States",
  },
  {
    id: 2,
    created: "2024-01-01",
    logName: "Verification",
    activity: "Verification",
    ipAddress: "192.168.1.1",
    status: "Approved",
    ipCountry: "United States",
  },
  {
    id: 3,
    created: "2024-01-01",
    logName: "Verification",
    activity: "Verification",
    ipAddress: "192.168.1.1",
    status: "Rejected",
    ipCountry: "United States",
  },
];