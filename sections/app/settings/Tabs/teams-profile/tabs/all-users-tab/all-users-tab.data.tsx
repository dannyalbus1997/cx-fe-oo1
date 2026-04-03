import React from "react";
// import ChipStatus from "@root/components/chips/Chip";
import type { AllUsersTabInterface } from "./all-users-tab.interface";
import {
  BoxLayout,
  EditActionIcon,
  LockActionIcon,
  SwitchField,
  ViewActionIcon,
} from "@root/components";
import { Box } from "@mui/material";
import { paths } from "@root/path";
import Link from "next/link";

// type ChipType =
//   | "default"
//   | "success"
//   | "warning"
//   | "error"
//   | "info"
//   | "inherit";

// const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
//   lead: { label: "Lead", type: "info" },
//   "with compliance": { label: "With Compliance", type: "default" },
//   "with partner bank": { label: "With Partner Bank", type: "warning" },
//   "application approved": { label: "Application Approved", type: "success" },
//   "application rejected": { label: "Application Rejected", type: "error" },
// };

// const sumsubChipMap: Record<string, { label?: string; type: ChipType }> = {
//   "not started": { label: "Not Started", type: "info" },
//   rejected: { label: "Rejected", type: "error" },
//   approved: { label: "Approved", type: "success" },
//   "reverification required": {
//     label: "Reverification Required",
//     type: "warning",
//   },
// };

// const complianceChipMap: Record<string, { label?: string; type: ChipType }> = {
//   "not started": { label: "Not Started", type: "error" },
//   screening: { label: "Screening", type: "warning" },
//   completed: { label: "Completed", type: "success" },
//   approved: { label: "Approved", type: "success" },
//   "awaiting customer response": {
//     label: "Awaiting Customer Response",
//     type: "info",
//   },
// };

// const renderChip = (
//   value: string,
//   map: Record<string, { label?: string; type: ChipType }>,
// ): JSX.Element => {
//   const key = value?.toLowerCase?.() ?? "";
//   const config = map[key] ?? { type: "default", label: value };
//   return (
//     <ChipStatus label={config.label ?? value} type={config.type} size="small" />
//   );
// };

export const allUsersTabTableColumns = ({
  // router,
  // methods,
  // handleSubmit,
  onStatusChangeSubmit,
  isUpdatingStatus,
}: any) => [
  {
    id: "userId",
    accessorFn: (row: AllUsersTabInterface) => row.userId,
    header: "User Id",
    cell: (info: any) => info.getValue() as string,
  },
  {
    id: "userName",
    accessorFn: (row: AllUsersTabInterface) => row.userName,
    header: "User Name",
    cell: (info: any) => info.getValue() as string,
  },
  {
    id: "email",
    accessorFn: (row: AllUsersTabInterface) => row.email,
    header: "Email",
    cell: (info: any) => info.getValue() as string,
  },
  {
    id: "userStatus",
    accessorFn: (row: AllUsersTabInterface) => row.userStatus,
    header: "User Status",
    cell: (info: any) => {
      const row = info.row.original;
      // Determine if user is active - check isActive first, then fallback to userStatus
      const isActive = row.isActive !== undefined 
        ? row.isActive 
        : row.userStatus?.toLowerCase() === "active";
      
      return (
        <SwitchField
          checked={isActive}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
            const newStatus = event.target.checked;
            // Call API to update user status
            onStatusChangeSubmit(row.userId || row.id.toString(), newStatus);
          }}
          disabled={isUpdatingStatus}
        />
      );
    },
  },

  {
    id: "role",
    accessorFn: (row: AllUsersTabInterface) => row.role,
    header: "Role",
    cell: (info: any) => info.getValue() as string,
  },
  {
    id: "timeStamp",
    accessorFn: (row: AllUsersTabInterface) => row.timeStamp,
    header: "Time Stamp",
    cell: (info: any) => info.getValue() as string,
  },
  {
    id: "actions",
    header: "Actions",
    cell: (info: any) => {
      const row = info.row.original;
      const userId = row.userId || row.id?.toString() || "";
      return (
        <BoxLayout display="flex" gap={1}>
          <Box 
            component={Link} 
            href={`${paths.settings.addUser}?mode=view&userId=${userId}`}
          >
            <ViewActionIcon width="18px" height="18px" />
          </Box>
          <Box 
            component={Link} 
            href={`${paths.settings.addUser}?mode=edit&userId=${userId}`}
          >
            <EditActionIcon width="18px" height="18px" />
          </Box>
          <Box component={Link} href={"/settings/lock-user"}>
            <LockActionIcon width="18px" height="18px" />
          </Box>
        </BoxLayout>
      );
    },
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
