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

export const roleOptions = [
  { _id: "admin", label: "Admin" },
  { _id: "compliance", label: "Compliance" },
  { _id: "user", label: "User" },
];

export const statusOptions = [
  { _id: "active", label: "Active" },
  { _id: "inactive", label: "Inactive" },
];

export const countryCodeOptions = [
  { code: "+44", flag: "🇬🇧", country: "UK" },
  { code: "+1", flag: "🇺🇸", country: "US" },
  { code: "+91", flag: "🇮🇳", country: "India" },
];
