import type { ActivityLog } from "./activity-log-card.interface";

export const getActivityLogTableColumns = (): any[] => [
  {
    id: "created",
    accessorFn: (row: ActivityLog) => row.created,
    header: "Created",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "logName",
    accessorFn: (row: ActivityLog) => row.logName,
    header: "Log Name",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "activity",
    accessorFn: (row: ActivityLog) => row.activity,
    header: "Activity",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "ipAddress",
    accessorFn: (row: ActivityLog) => row.ipAddress,
    header: "IP Address",
    cell: (info: any) => info.getValue() || "-",
    isSortable: false,
  },
  {
    id: "ipCountry",
    accessorFn: (row: ActivityLog) => row.ipCountry,
    header: "IP Country",
    cell: (info: any) => info.getValue() || "-",
    isSortable: false,
  },
  {
    id: "user",
    accessorFn: (row: ActivityLog) => row.user,
    header: "User",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
];

