// Left column static data

export const COMPLIANCE_STATUS_OPTIONS = ["Pending", "On Hold", "Approve", "Decline"] as const;

export type ComplianceStatusOption = (typeof COMPLIANCE_STATUS_OPTIONS)[number];

const normalizeTransactionStatus = (s?: string): string =>
  (s ?? "").trim().toUpperCase().replace(/\s+/g, "_");

export const isComplianceOptionDisabled = (
  status: ComplianceStatusOption,
  transactionStatus?: string
): boolean => {
  const normalized = normalizeTransactionStatus(transactionStatus);
  // PENDING_COMPLIANCE: Pending disabled, On Hold active, rest enabled
  if (normalized === "PENDING_COMPLIANCE") {
    return status === "Pending";
  }
  // ON_HOLD_COMPLIANCE: Pending and On Hold disabled, Approve active, rest enabled
  if (normalized === "ON_HOLD_COMPLIANCE") {
    return status === "Pending" || status === "On Hold";
  }
  return false;
};

export const getFirstEnabledComplianceStatus = (transactionStatus?: string): ComplianceStatusOption => {
  const normalized = normalizeTransactionStatus(transactionStatus);
  if (normalized === "PENDING_COMPLIANCE") return "On Hold";
  if (normalized === "ON_HOLD_COMPLIANCE") return "Approve";
  return "On Hold";
};

export const COMPLIANCE_STATUS_TO_API: Record<ComplianceStatusOption, "PENDING" | "ON_HOLD" | "APPROVE" | "DECLINE"> = {
  Pending: "PENDING",
  "On Hold": "ON_HOLD",
  Approve: "APPROVE",
  Decline: "DECLINE",
};

export const ACCOUNT_CREDITED = {
  clientId: "M001",
  customer: "Syncom Operations",
} as const;

export const BENEFICIARY_DETAILS = {
  name: "Scom",
  accountNumber: "34144331",
  sortCode: "23-44-21",
} as const;

export const DESCRIPTION_PARTS = [
  "RF £ 15.00",
  "FP171754",
  "88997745",
  "ABC Corporation",
] as const;

export const PURPOSE_OF_PAYMENT = [
  "Other Payments",
  "Personal Finance: Education",
] as const;

export const PAYMENT_METHOD = {
  type: "Swift",
  debitLabel: "Debit",
  currency: "GBP 100.00",
} as const;
