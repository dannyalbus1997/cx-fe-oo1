"use client";
import React from "react";
import {
  NotesCard,
  ActivityLogCard,
  CompanyInfoCard,
  TransactionsCard,
  AccountAccordionsCard,
  MonthlyTransactionsCard,
} from "./components";
import useHomeTab from "./use-home-tab";
import { BoxLayout, ContainerGridLayout, ItemGridLayout } from "@root/components";
import type { CompanyData } from "./components/account-accordions/account-information/account-information.interface";

interface HomeTabProps {
  onNavigateToLogs?: () => void;
  onNavigateToAccountDetails?: () => void;
}

const HomeTab = ({ onNavigateToLogs, onNavigateToAccountDetails }: HomeTabProps) => {
  const {
    companyId,
    companyInfo,
    activityLogs,
    isActivityLogLoading,
    transactionsDetailsData,
    isCompanyDetailsLoading,
    isTransactionsDetailsLoading,
  } = useHomeTab();

  return (
    <BoxLayout>
      <ContainerGridLayout spacing={2}>
        <ItemGridLayout xs={12} lg={6}>
          <CompanyInfoCard companyInfo={companyInfo} isLoading={isCompanyDetailsLoading} />
          <AccountAccordionsCard companyInfo={companyInfo as CompanyData | undefined} />
        </ItemGridLayout>

        <ItemGridLayout xs={12} lg={6}>
          <MonthlyTransactionsCard companyId={companyId} />
          <TransactionsCard 
            transactions={transactionsDetailsData} 
            isLoading={isTransactionsDetailsLoading}
            onNavigateToAccountDetails={onNavigateToAccountDetails}
          />
          <ActivityLogCard
            activityLogs={activityLogs}
            isLoading={isActivityLogLoading}
            onViewAllClick={onNavigateToLogs}
          />
          <NotesCard />
        </ItemGridLayout>
      </ContainerGridLayout>
    </BoxLayout>
  );
};

export default HomeTab;
