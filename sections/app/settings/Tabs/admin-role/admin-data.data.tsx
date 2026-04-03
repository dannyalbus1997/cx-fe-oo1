import { Box, Typography, IconButton } from "@mui/material";

import ViewTransparentIcon from "@root/assets/common/view-transparent-icon";
import EditTransparentIcon from "@root/assets/common/edit-transparent-icon";
import { SwitchField, ChipStatus } from "@root/components";
export interface RoleData {
  id: number | string;
  roleName: string;
  roleDescription: string;
  isDefault?: boolean;
  roleStatus: boolean;
  createdDate: string;
  lastUpdatedDate: string;
}

export interface AdminColumnsProps {
  handleStatusToggle: (id: number | string, checked: boolean) => void;
  handleView: (role: RoleData) => void;
  handleEdit: (role: RoleData) => void;
}

export const AdminColumns = ({
  handleStatusToggle,
  handleView,
  handleEdit,
}: AdminColumnsProps) => {
  return [
    {
      id: "srNo",
      accessorFn: () => "",
      header: "Sr.",
      cell: (info: any) => {
        const index = info.row.index;
        return <Typography variant="textMd">{index + 1}</Typography>;
      },
      isSortable: false,
    },
    {
      id: "roleName",
      accessorFn: (row: RoleData) => row.roleName,
      header: "Role Name",
      cell: (info: any) => {
        const role = info.row.original;
        return (
          <Box>
            <Typography>{role.roleName}</Typography>
            {role.isDefault && (
              <Box sx={{ mt: 0.5 }}>
                <ChipStatus
                  label="Default Role"
                  type="default"
                  size="small"
                  shape="fullRounded"
                />
              </Box>
            )}
          </Box>
        );
      },
      isSortable: false,
    },
    {
      id: "roleDescription",
      accessorFn: (row: RoleData) => row.roleDescription,
      header: "Role Description",
      cell: (info: any) => info.getValue(),
      isSortable: false,
    },
    {
      id: "roleStatus",
      accessorFn: (row: RoleData) => row.roleStatus,
      header: "Role Status",
      cell: (info: any) => {
        const role = info.row.original;
        return (
          <SwitchField
            checked={role.roleStatus}
            onChange={(e: any) => handleStatusToggle(role.id, e.target.checked)}
          />
        );
      },
      isSortable: false,
    },
    {
      id: "createdDate",
      accessorFn: (row: RoleData) => row.createdDate,
      header: "Created Date & Time",
      cell: (info: any) => (
        <Typography variant="textMd">{info.getValue()}</Typography>
      ),
      isSortable: false,
    },
    {
      id: "lastUpdatedDate",
      accessorFn: (row: RoleData) => row.lastUpdatedDate,
      header: "Last Updated Date",
      cell: (info: any) => info.getValue(),
      isSortable: false,
    },
    {
      id: "actions",
      accessorFn: () => "",
      header: "Actions",
      cell: (info: any) => {
        const role = info.row.original;
        return (
          <Box sx={{ display: "flex" }}>
            <IconButton onClick={() => handleView(role)} size="small">
              <ViewTransparentIcon />
            </IconButton>
            <IconButton onClick={() => handleEdit(role)} size="small">
              <EditTransparentIcon />
            </IconButton>
          </Box>
        );
      },
      isSortable: false,
    },
  ];
};
export const rolesData: RoleData[] = [
  {
    id: 1,
    roleName: "Platform Administrator",
    roleDescription:
      "Manages all system-wide settings,\nconfigurations, and infrastructure controls.",
    isDefault: true,
    roleStatus: true,
    createdDate: "11-24-2025 9:32 AM",
    lastUpdatedDate: "11-24-2025 9:32 AM",
  },
  {
    id: 2,
    roleName: "User & Access Controller",
    roleDescription:
      "Oversees user creation, roles, permissions,\nand overall access governance.",
    roleStatus: true,
    createdDate: "11-24-2025 9:32 AM",
    lastUpdatedDate: "11-24-2025 9:32 AM",
  },
  {
    id: 3,
    roleName: "Data & Security Manager",
    roleDescription:
      "Handles security controls, data privacy policies,\nand platform protection measures.",
    roleStatus: true,
    createdDate: "11-24-2025 9:32 AM",
    lastUpdatedDate: "11-24-2025 9:32 AM",
  },
  {
    id: 4,
    roleName: "System Auditor",
    roleDescription:
      "Reviews logs, monitors activities,\nand ensures full compliance across the platform.",
    roleStatus: false,
    createdDate: "11-24-2025 9:32 AM",
    lastUpdatedDate: "11-24-2025 9:32 AM",
  },
];
