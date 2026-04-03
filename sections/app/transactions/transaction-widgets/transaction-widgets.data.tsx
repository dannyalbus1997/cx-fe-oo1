import {
  BankClockIcon,
  CalendarDayIcon,
  CheckCircleIcon,
  CoinsFrontEthereumIcon,
  MoneyExchangeIcon,
  ShieldUserIcon,
} from "@root/images";

export const TRANSACTION_WIDGETS_DATA = [
  {
    id: 1,
    title: "Today's Transactions",
    icon: CalendarDayIcon,
    key: "todayTransactions",
  },
  {
    id: 2,
    title: "Pending Compliance",
    icon: ShieldUserIcon,
    key: "pendingCompliance",
  },
  {
    id: 3,
    title: "Pending Crypto",
    icon: MoneyExchangeIcon,
    key: "pendingCrypto",
  },
  {
    id: 4,
    title: "Pending Service Provider",
    icon: BankClockIcon,
    key: "pendingServiceProvider",
  },
  {
    id: 5,
    title: "Completed",
    icon: CheckCircleIcon,
    key: "completed",
  },
  {
    id: 6,
    title: "Total Transactions",
    icon: CoinsFrontEthereumIcon,
    key: "totalTransactions",
  },
];

