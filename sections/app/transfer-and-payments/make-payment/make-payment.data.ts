import PayoutIcon from "@root/assets/common/payout-icon";
// import TransferIcon from "@root/assets/common/transfer-icon";
import { paths } from "@root/path";
import type { MakePaymentCardConfig } from "./make-payment.interface";
import { CryptoIcon } from "@root/components";

export const makePaymentCardsData: MakePaymentCardConfig[] = [
  {
    action: "payout",
    title: "Payout",
    description: "Send funds to an external bank account.",
    href: paths?.payout,
    Icon: PayoutIcon,
    iconProps: { width: "90px", height: "90px" },
  },
  // {
  //   action: "transfer",
  //   title: "Transfer",
  //   description: "Instantly move funds between your accounts.",
  //   href: paths?.transfer,
  //   Icon: TransferIcon,
  //   iconProps: { width: "90px", height: "90px" },
  // },
  {
    action: "crypto",
    title: "Crypto",
    description: "Safely transfer crypto assets across supported blockchain networks..",
    href: paths.crypto(),
    Icon: CryptoIcon,
    iconProps: { width: "90px", height: "90px" },
  },
];


