// Filter options data
export const roleNameOptions = [
  { label: "Admin", value: "Admin" },
  { label: "Compliance", value: "Compliance" },
  { label: "User", value: "User" },
  { label: "Manager", value: "Manager" },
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
