import type React from "react";

export type MakePaymentCardAction = "payout" | "transfer" | "crypto";

type IconProps = {
  width?: string;
  height?: string;
};

export type MakePaymentCardConfig = {
  action: MakePaymentCardAction;
  title: string;
  description: string;
  href: string;
  Icon: React.ComponentType<IconProps>;
  iconProps?: IconProps;
};