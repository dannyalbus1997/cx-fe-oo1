import type { ScheduledPaymentDataItem } from "@root/sections/app/mass-payout/Tabs/scheduled-payments-table/scheduled-payments-table-interface";

export interface EditScheduleModalProps {
  open: boolean;
  onClose: () => void;
  rowData?: ScheduledPaymentDataItem | null;
}

