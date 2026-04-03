import {
  cardBlueIcon,
  cardGreenIcon,
  cardRedIcon,
  cardYellowIcon,
} from "@root/images";

export const ACCOUNTS_AND_WALLET_CARDS_DATA = [
  {
    id: 1,
    title: "Total",
    count: 30,
    icon: cardBlueIcon,
    bgColor: "info.50",
  },
  {
    id: 2,
    title: "Pending",
    count: 12,
    icon: cardYellowIcon,
    bgColor: "warning.50",
  },
  {
    id: 3,
    title: "Rejected",
    count: "09",
    icon: cardRedIcon,
    bgColor: "error.50",
  },
  {
    id: 4,
    title: "Approved",
    count: "09",
    icon: cardGreenIcon,
    bgColor: "success.50",
  },
];
