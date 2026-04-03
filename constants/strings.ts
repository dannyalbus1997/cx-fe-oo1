export const PAYMENT_TYPES = {
    PAYOUT: 'payout',
    TRANSFER: 'transfer',
  } as const;
  
export const PAYMENT_FREQUENCIES = {
    DAILY: "Daily",
    WEEKLY: "Weekly",
    MONTHLY: "Monthly",
} as const;

export const ACCOUNT_TYPES = {
    SENDER: "sender",
    RECEIVER: "receiver",
    BENEFICIARY: "beneficiary",
} as const;