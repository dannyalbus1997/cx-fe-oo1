'use client'
import { Daily } from "./tabs/daily";
import { Monthly } from "./tabs/monthly";
import Yearly from "./tabs/yearly/yearly";
import { BasicCard, CustomTypography, HorizontalTabs } from "@root/components";
import { TRANSACTION_LIMITS_TABS_ARRAY } from "./transaction-limits.data";
import useTransferLimits from "./use-transfer-limits";

interface TransactionLimitsProps {
  selectedCardId: string;
  selectedCard: any;
  isLoading: boolean;
}

const TransactionLimits = ({ selectedCardId, selectedCard, isLoading: isAccountsLoading }: TransactionLimitsProps) => {
  const { monthlyLimits, yearlyLimits, dailyLimits, isLoading } = useTransferLimits({ selectedCardId });

  return (
    <BasicCard customStyles={{ height: "100%" }}>
      <CustomTypography variant="xsBold">Transaction Limits</CustomTypography>
      <HorizontalTabs
        tabsArray={TRANSACTION_LIMITS_TABS_ARRAY}
        index={0}
        iconPosition="end"
      >
        <Daily limits={dailyLimits} isLoading={isLoading} isAccountsLoading={isAccountsLoading} selectedCard={selectedCard} />
        <Monthly limits={monthlyLimits} isLoading={isLoading} isAccountsLoading={isAccountsLoading} selectedCard={selectedCard} />
        <Yearly limits={yearlyLimits} isLoading={isLoading} isAccountsLoading={isAccountsLoading} selectedCard={selectedCard} />
      </HorizontalTabs>
    </BasicCard>
  );
};

export default TransactionLimits;
