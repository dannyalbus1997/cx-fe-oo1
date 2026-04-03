"use client";
import {
  BoxLayout,
  CustomSkeleton,
  CustomTypography,
  OutgoingLimitIcon,
} from "@root/components";
import type { TabsProps } from "../tabs.interface";
import { styles } from "../tabs.styles";

const Monthly = ({ limits, isLoading, selectedCard, isAccountsLoading }: TabsProps) => {

  const currencySymbol = selectedCard?.currencyCode === "GBP" ? "£" : selectedCard?.currencyCode === "EUR" ? "€" : "$";
  return (
    isLoading || isAccountsLoading ? <CustomSkeleton variant="rectangular" width={'100%'} /> :
      <BoxLayout
        customStyles={styles?.transactionCard}
      >
        <BoxLayout
          customStyles={styles?.content}
        >
          <OutgoingLimitIcon
            sx={styles?.icon}
          />
          <BoxLayout>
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
export default Monthly;
