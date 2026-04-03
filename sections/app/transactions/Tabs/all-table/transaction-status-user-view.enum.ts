export enum TransactionStatusUserView {
  IN_PROGRESS = "IN_PROGRESS",
  PENDING_COMPLIANCE = "PENDING_COMPLIANCE",
  ON_HOLD_COMPLIANCE = "ON_HOLD_COMPLIANCE",
  ON_HOLD = "ON_HOLD",
  FAILED = "FAILED",
  PENDING_SP = "PENDING_SP",
  PENDING_CLEARANCE = "PENDING_CLEARANCE",
  DECLINED = "DECLINED",
  REJECTED = "REJECTED",
  COMPLETED = "COMPLETED",
}

export type TransactionStatusChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

/** Single source of truth: label + chip type per enum. Change here when enum or design changes. */
export const TRANSACTION_STATUS_CHIP_CONFIG: Record<
  TransactionStatusUserView,
  { label: string; type: TransactionStatusChipType }
> = {
  [TransactionStatusUserView.IN_PROGRESS]: { label: "In Progress", type: "info" },
  [TransactionStatusUserView.PENDING_COMPLIANCE]: { label: "Pending Compliance", type: "warning" },
  [TransactionStatusUserView.ON_HOLD_COMPLIANCE]: { label: "On Hold Compliance", type: "inherit" },
  [TransactionStatusUserView.ON_HOLD]: { label: "On Hold", type: "inherit" },
  [TransactionStatusUserView.FAILED]: { label: "Failed", type: "error" },
  [TransactionStatusUserView.PENDING_SP]: { label: "Pending SP", type: "warning" },
  [TransactionStatusUserView.PENDING_CLEARANCE]: { label: "Pending Clearance", type: "info" },
  [TransactionStatusUserView.DECLINED]: { label: "Declined", type: "error" },
  [TransactionStatusUserView.REJECTED]: { label: "Rejected", type: "error" },
  [TransactionStatusUserView.COMPLETED]: { label: "Completed", type: "success" },
};
