import type { PaymentsListTableDataItem } from "../payments-list-table.interface";


export interface ViewEditPayoutModalProps {
  open: boolean;
  onClose: () => void;
  mode: "view" | "edit";
  id?: string | number | null;
  rowData?: PaymentsListTableDataItem | null; // Keep for backward compatibility, will be populated from API
}

export type PaymentFrequency = "Daily" | "Weekly" | "Monthly";

