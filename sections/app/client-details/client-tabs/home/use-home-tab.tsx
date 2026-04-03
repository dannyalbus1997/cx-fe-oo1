'use client';

import { useSearchParams } from "next/navigation";
import { useGetCompanyByIdQuery } from "@root/services/app/accounts-api/accounts-api";
import { useGetTransactionsQuery } from "@root/services/app/transactions/transaction-api";
import { useGetActivityLogQuery } from "@root/services/app/home/home-api";

const useHomeTab = () => {
    const searchParams = useSearchParams();
    const companyId = searchParams.get("clientId");

    const { data: companyDetails, isLoading: isCompanyDetailsLoading } = useGetCompanyByIdQuery(companyId as string, {
        skip: !companyId,
    });
    const companyInfo = companyDetails?.data;

    const { data: activityLogData, isLoading: isActivityLogLoading } = useGetActivityLogQuery(
        { companyId: companyId ?? undefined },
        { skip: !companyId }
    );
    const activityLogs = activityLogData?.data?.records || [];

    const { data: transactionsData, isLoading: isTransactionsDetailsLoading } = useGetTransactionsQuery({
        limit: 5,
        offset: 0,
    });
    const transactionsDetailsData = transactionsData?.data?.records || [];

    return {
        companyId,
        companyInfo,
        activityLogs,
        isActivityLogLoading,
        transactionsDetailsData,
        isCompanyDetailsLoading,
        isTransactionsDetailsLoading,
    }
}

export default useHomeTab
