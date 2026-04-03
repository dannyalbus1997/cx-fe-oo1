"use client";
import type { TabsProps } from "../tabs.interface";
import {
  BoxLayout,
  CustomSkeleton,
  CustomTypography,
  OutgoingLimitIcon,
} from "@root/components";
import { styles } from "../tabs.styles";

const Yearly = ({ limits, isLoading, selectedCard, isAccountsLoading }: TabsProps) => {
  const currencySymbol = selectedCard?.currencyCode === "GBP" ? "£" : selectedCard?.currencyCode === "EUR" ? "€" : "$";
  return (
    isLoading || isAccountsLoading ? <CustomSkeleton variant="rectangular" width={'100%'} /> :
      <BoxLayout
        customStyles={styles?.transactionCard}
      >
        <BoxLayout
          className="transactionCard"
          customStyles={styles?.content}
        >
          <OutgoingLimitIcon
            sx={styles?.icon}
          />
          <BoxLayout customStyles={{ display: "flex", flexDirection: "column" }}>
            <CustomTypography variant="textMdMedium">
              Outgoing Limits
            </CustomTypography>
            <CustomTypography variant="smBold">
              {currencySymbol}
              {limits?.length > 0 ? limits[0]?.value : 0.00}</CustomTypography>
          </BoxLayout>
        </BoxLayout>
      </BoxLayout>
  );
};

export default Yearly;
