"use client"

import { useGetTransactionsLimitsQuery } from "@root/services/app/users-accounts/users-accounts.api"

/** Complete limit object from API (by limitType: DAILY | MONTHLY | YEARLY | WEEKLY) */
export interface TransactionLimitItem {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: string | null
    accountId: string
    limitType: "DAILY" | "MONTHLY" | "YEARLY"
    value: number
    status: boolean
    effectiveFrom: string
}

const useTransferLimits = ({ selectedCardId }: { selectedCardId: string }) => {
    const { data: transactionsLimits, isLoading } =
        useGetTransactionsLimitsQuery(selectedCardId, {
            skip: !selectedCardId,
        })

    const limits: TransactionLimitItem[] = Array.isArray(transactionsLimits?.limits)
        ? (transactionsLimits.limits as TransactionLimitItem[])
        : []

    const dailyLimit = limits?.find((item) => item?.limitType === "DAILY")
    const monthlyLimit = limits?.find((item) => item?.limitType === "MONTHLY")
    const yearlyLimit = limits?.find((item) => item?.limitType === "YEARLY")


    return {
        transactionsLimits,
        limits,
        dailyLimit,
        monthlyLimit,
        yearlyLimit,
        dailyLimits: dailyLimit ? [dailyLimit] : [],
        monthlyLimits: monthlyLimit ? [monthlyLimit] : [],
        yearlyLimits: yearlyLimit ? [yearlyLimit] : [],
        minimumBalanceLimit: transactionsLimits?.minimumBalanceLimit,
        isLoading,
    }
}

export default useTransferLimits