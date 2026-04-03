export const TRANSACTIONS_TABS_ARRAY = [
  { name: "All" },
  // { name: "Inprogress" },
  { name: "Compliance" },
  { name: "Service Provider" },
  // { name: "Crypto" },
  { name: "Completed" },
  // { name: "Pending Transaction-CB" },
  { name: "Declined" },
  // { name: "Failed" },
  { name: "Receivables" },
];

/** API status param per tab index (undefined = All, no filter) */
export const TRANSACTIONS_TAB_STATUS_MAP: (string | undefined)[] = [
  undefined, // All
  // "IN_PROGRESS",
  "COMPLIANCE",
  "PENDING_SP",
  "COMPLETED",
  "DECLINED",
  // "FAILED",
  "RECEIVABLES",
];
