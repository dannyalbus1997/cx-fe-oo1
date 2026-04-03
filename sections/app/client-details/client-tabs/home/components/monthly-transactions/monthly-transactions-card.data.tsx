import { CreditIcon, DebitIcon, TotalIcon } from "@root/images";

interface TransactionCardData {
  label: string;
  amount: string;
  Icon: any;
  bgcolor: string;
}

export const getTransactionCardsData = (
  formattedCredits: string,
  formattedDebits: string,
  formattedTotal: string
): TransactionCardData[] => [
  {
    label: "Credits",
    amount: formattedCredits,
    Icon: CreditIcon,
    bgcolor: "rgba(220, 250, 248, 0.34)",
  },
  {
    label: "Debit",
    amount: formattedDebits,
    Icon: DebitIcon,
    bgcolor: "rgba(255, 224, 235, 0.34)",
  },
  {
    label: "Total",
    amount: formattedTotal,
    Icon: TotalIcon,
    bgcolor: "rgba(231, 237, 255, 0.34)",
  },
];

