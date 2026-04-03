// Filter options data
export const roleNameOptions = [
  { label: "Company Administrator", value: "Company Administrator" },
  { label: "User & Access Controller", value: "User & Access Controller" },
  { label: "Data & Security Manager", value: "Data & Security Manager" },
  { label: "System Auditor", value: "System Auditor" },
];

export const userStatusOptions = [
  { label: "Active", value: "Active" },
  { label: "Inactive", value: "Inactive" },
];

// Default filter values
export const defaultFilterValues = {
  roleName: "",
  userStatus: "",
  createdDate: {
    startDate: null,
    endDate: null,
    key: "selection",
  },
  lastUpdatedDate: {
    startDate: null,
    endDate: null,
    key: "selection",
  },
};
