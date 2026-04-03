"use client";

import { useState, useEffect } from "react";
import dayjs from "dayjs";
import { useForm } from "react-hook-form";
import { useGetHomeDataQuery } from "@root/services/app/home/home-api";

interface UseMonthlyTransactionsCardProps {
    companyId?: string | null;
    currencyCode?: string;
    month?: string;
    onCurrencyChange?: (currency: string) => void;
    onMonthChange?: (month: string) => void;
}

const useMonthlyTransactionsCard = ({
    companyId,
    currencyCode: currencyCodeProp,
    month: monthProp,
    onCurrencyChange,
    onMonthChange,
}: UseMonthlyTransactionsCardProps = {}) => {
    const [currencyCode, setCurrencyCode] = useState<string>(currencyCodeProp || "GBP");
    const [month, setMonth] = useState<string>(monthProp || dayjs().format("YYYY-MM"));

    const { data: homeData, isLoading: isHomeDataLoading } = useGetHomeDataQuery({
        companyId: companyId ?? undefined,
        currencyCode,
        month,
    });
    const monthlyTransactionsData = homeData?.data?.monthlyTransactions;

    const methods = useForm({
        defaultValues: {
            currencyCode: currencyCode,
            month: month ? dayjs(month).toDate() : dayjs().toDate(),
        },
    });

    const watchedCurrency = methods.watch("currencyCode");
    const watchedMonth = methods.watch("month");

    useEffect(() => {
        if (watchedCurrency && watchedCurrency !== currencyCode) {
            setCurrencyCode(watchedCurrency);
            onCurrencyChange?.(watchedCurrency);
        }
    }, [watchedCurrency, currencyCode, onCurrencyChange]);

    useEffect(() => {
        if (watchedMonth) {
            const monthString = dayjs(watchedMonth).format("YYYY-MM");
            if (monthString !== month) {
                setMonth(monthString);
                onMonthChange?.(monthString);
            }
        }
    }, [watchedMonth, month, onMonthChange]);

    useEffect(() => {
        if (currencyCodeProp && currencyCodeProp !== currencyCode) {
            setCurrencyCode(currencyCodeProp);
            methods.setValue("currencyCode", currencyCodeProp);
        }
    }, [currencyCodeProp, currencyCode, methods]);

    useEffect(() => {
        if (monthProp) {
            const monthDate = dayjs(monthProp).toDate();
            const currentMonth = methods.getValues("month");
            if (!currentMonth || dayjs(monthDate).format("YYYY-MM") !== dayjs(currentMonth).format("YYYY-MM")) {
                setMonth(monthProp);
                methods.setValue("month", monthDate);
            }
        }
    }, [monthProp, methods]);

    const credits = monthlyTransactionsData?.credits || "0.00";
    const debits = monthlyTransactionsData?.debits || "0.00";
    const total = monthlyTransactionsData?.total || "0.00";

    const formatCurrency = (amount: string | number | undefined) => {
        if (!amount) return "£0.00";
        const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
        const currencySymbol = currencyCode === "USD" ? "$" : currencyCode === "EUR" ? "€" : "£";
        return `${currencySymbol}${numAmount.toFixed(2)}`;
    };

    return {
        total,
        debits,
        credits,
        methods,
        currencyCode,
        formatCurrency,
        isHomeDataLoading,
        monthlyTransactionsData,
    };
};

export default useMonthlyTransactionsCard;

