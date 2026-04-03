import type { PermissionItem } from "@root/components";

export const portalOptions = [
  { _id: "1", label: "super Admin" },
  { _id: "2", label: "Company Owner" },
];

// Combined permissions array
export const allPermissions: PermissionItem[] = [
  {
    label: "Dashboard",
    value: "dashboard",
    children: [
      {
        label: "View",
        value: "dashboard_view",
      },
    ],
  },
  {
    label: "XPD",
    value: "xpd",
    children: [
      {
        label: "View",
        value: "xpd_view",
      },
      {
        label: "Edit",
        value: "xpd_edit",
      },
      {
        label: "Delete",
        value: "xpd_delete",
      },
    ],
  },
  {
    label: "Onboardings",
    value: "onboardings",
    children: [
      {
        label: "Leads",
        value: "leads",
        children: [
          {
            label: "View",
            value: "leads_view",
          },
          {
            label: "Edit",
            value: "leads_edit",
          },
          {
            label: "Delete",
            value: "leads_delete",
          },
        ],
      },
      {
        label: "Compliance",
        value: "compliance",
        children: [
          {
            label: "View",
            value: "compliance_view",
          },
          {
            label: "Edit",
            value: "compliance_edit",
          },
          {
            label: "Delete",
            value: "compliance_delete",
          },
        ],
      },
      {
        label: "Application Approved",
        value: "application_approve",
        children: [
          {
            label: "View",
            value: "application_approve_view",
          },
          {
            label: "Edit",
            value: "application_approve_edit",
          },
          {
            label: "Delete",
            value: "application_approve_delete",
          },
        ],
      },
    ],
  },
  {
    label: "XPD Profile Details",
    value: "xpd_profile_details",
    children: [
      {
        label: "View",
        value: "xpd_profile_view",
      },
      {
        label: "Edit",
        value: "xpd_profile_edit",
      },
      {
        label: "Delete",
        value: "xpd_profile_delete",
      },
    ],
  },
  {
    label: "Requests",
    value: "requests",
    children: [
      {
        label: "View",
        value: "requests_view",
      },
      {
        label: "Edit",
        value: "requests_edit",
      },
      {
        label: "Delete",
        value: "requests_delete",
      },
    ],
  },
  {
    label: "Affiliates",
    value: "affiliates",
    children: [
      {
        label: "View",
        value: "affiliates_view",
      },
      {
        label: "Edit",
        value: "affiliates_edit",
      },
      {
        label: "Delete",
        value: "affiliates_delete",
      },
    ],
  },
  {
    label: "Accounts",
    value: "accounts",
    children: [
      {
        label: "View",
        value: "accounts_view",
      },
      {
        label: "Edit",
        value: "accounts_edit",
      },
      {
        label: "Delete",
        value: "accounts_delete",
      },
    ],
  },
  {
    label: "Reports",
    value: "reports",
    children: [
      {
        label: "View",
        value: "reports_view",
      },
      {
        label: "Edit",
        value: "reports_edit",
      },
      {
        label: "Delete",
        value: "reports_delete",
      },
    ],
  },
];



export const admin_app_permissions = [
  {
    label: "User",
    value: "user",
    children: [
      { label: "User Create", value: "admin_app.user.create" },
      { label: "User View", value: "admin_app.user.view" },
      { label: "User Update", value: "admin_app.user.update" },
      { label: "User Delete", value: "admin_app.user.delete" },
      { label: "User Download", value: "admin_app.user.download" },
    ],
  },
  {
    label: "System",
    value: "system",
    children: [
      { label: "System Create", value: "admin_app.system.create" },
      { label: "System View", value: "admin_app.system.view" },
      { label: "System Update", value: "admin_app.system.update" },
      { label: "System Delete", value: "admin_app.system.delete" },
      { label: "System Download", value: "admin_app.system.download" },
    ],
  },
  {
    label: "Permission",
    value: "permission",
    children: [
      { label: "Permission Create", value: "admin_app.permission.create" },
      { label: "Permission View", value: "admin_app.permission.view" },
      { label: "Permission Update", value: "admin_app.permission.update" },
      { label: "Permission Delete", value: "admin_app.permission.delete" },
      { label: "Permission Download", value: "admin_app.permission.download" },
    ],
  },
  {
    label: "Company",
    value: "company",
    children: [
      { label: "Company Create", value: "admin_app.company.create" },
      { label: "Company View", value: "admin_app.company.view" },
      { label: "Company Update", value: "admin_app.company.update" },
      { label: "Company Delete", value: "admin_app.company.delete" },
      { label: "Company Download", value: "admin_app.company.download" },
    ],
  },
  {
    label: "Role",
    value: "role",
    children: [
      { label: "Role Create", value: "admin_app.role.create" },
      { label: "Role View", value: "admin_app.role.view" },
      { label: "Role Update", value: "admin_app.role.update" },
      { label: "Role Delete", value: "admin_app.role.delete" },
      { label: "Role Download", value: "admin_app.role.download" },
    ],
  },
];

export const corporate_app_permissions = [
  {
    label: "User",
    value: "user",
    children: [
      { label: "User Create", value: "corporate_app.user.create" },
      { label: "User View", value: "corporate_app.user.view" },
      { label: "User Update", value: "corporate_app.user.update" },
      { label: "User Delete", value: "corporate_app.user.delete" },
      { label: "User Download", value: "corporate_app.user.download" },
    ],
  },
  {
    label: "Company",
    value: "company",
    children: [
      { label: "Company Create", value: "corporate_app.company.create" },
      { label: "Company View", value: "corporate_app.company.view" },
      { label: "Company Update", value: "corporate_app.company.update" },
      { label: "Company Delete", value: "corporate_app.company.delete" },
      { label: "Company Download", value: "corporate_app.company.download" },
    ],
  },
  {
    label: "Report",
    value: "report",
    children: [
      { label: "Report Create", value: "corporate_app.report.create" },
      { label: "Report View", value: "corporate_app.report.view" },
      { label: "Report Update", value: "corporate_app.report.update" },
      { label: "Report Delete", value: "corporate_app.report.delete" },
      { label: "Report Download", value: "corporate_app.report.download" },
    ],
  },
  {
    label: "Transaction",
    value: "transaction",
    children: [
      { label: "Transaction Create", value: "corporate_app.transaction.create" },
      { label: "Transaction View", value: "corporate_app.transaction.view" },
      { label: "Transaction Update", value: "corporate_app.transaction.update" },
      { label: "Transaction Delete", value: "corporate_app.transaction.delete" },
      { label: "Transaction Download", value: "corporate_app.transaction.download" },
    ],
  },
  {
    label: "Account",
    value: "account",
    children: [
      { label: "Account Create", value: "corporate_app.account.create" },
      { label: "Account View", value: "corporate_app.account.view" },
      { label: "Account Update", value: "corporate_app.account.update" },
      { label: "Account Delete", value: "corporate_app.account.delete" },
      { label: "Account Download", value: "corporate_app.account.download" },
    ],
  },
];

