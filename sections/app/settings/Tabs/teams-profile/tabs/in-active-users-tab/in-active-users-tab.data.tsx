import { Box } from "@mui/material";
import {
  BoxLayout,
  EditActionIcon,
  SwitchField,
  ViewActionIcon
} from "@root/components";
import { paths } from "@root/path";
import Link from "next/link";
import React from "react";
import type { AllUsersTabInterface } from "../all-users-tab/all-users-tab.interface";

export const inActiveUsersTabTableColumns = ({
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
            <ViewActionIcon width="18px" height="18px" fill="warning.500" />
          </Box>
          <Box 
            component={Link} 
            href={`${paths.settings.addUser}?mode=edit&userId=${userId}`}
          >
            <EditActionIcon width="18px" height="18px" iconColor="warning.500" />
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
