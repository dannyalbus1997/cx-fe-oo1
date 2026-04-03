"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import type { PaymentFrequency, ViewEditPayoutModalProps } from "./view-edit-payout-modal.interface";
import { PROCESSING_FEE } from "./constants";
import { useGetServiceProviderPaymentMethodsQuery } from "@root/services/app/service-provider/service-provider-api";
import { amountToString } from "./utils";

type PayoutFormData = {
    amount: string | null;
    transferMethod: { _id: string; label: string } | null;
    reference: string;
    scheduleName: string | null;
    paymentFrequency: PaymentFrequency;
    startDate: Date | null;
    endDate: Date | null;
    startMonth: Date | null;
    endMonth: Date | null;
    time: Date | null;
    transactionDate: string | null;
};

type PaymentSchedulerRow = {
    id?: string | number;
    name?: string;
    paymentFrequency?: PaymentFrequency | string;
    startDate?: string | Date;
    endDate?: string | Date;
    transferTime?: string;
    effectivePeriod?: {
        frequencyDetails?: string | null;
        dateRange?: string | null;
    } | null;
    paymentDetails?: {
        amount?: number | string;
        currencyCode?: string;
        reference?: string;
        provider?: string;
        totalAmount?: number;
        processingFee?: number;
        transferMethodId?: string;
    };
};

export const useViewPayoutModal = ({ rowData }: Pick<ViewEditPayoutModalProps, "rowData">) => {
    const scheduler = useMemo(
        () => (rowData || {}) as PaymentSchedulerRow,
        [rowData]
    );

    const { data: paymentMethodsResponse } = useGetServiceProviderPaymentMethodsQuery({
        params: { currencyCode: "" },
    });
    const transferMethodOptions = useMemo(() => {
        const records = paymentMethodsResponse?.data?.records ?? [];
        return records
            .filter((pm: any) => pm?.id && (pm?.slug || pm?.name))
            .map((pm: any) => ({
                _id: String(pm.id),
                label: String(pm.name || pm.slug || ""),
                name: String(pm.name || ""),
                slug: String(pm.slug || ""),
            }));
    }, [paymentMethodsResponse]);

    const initialAmountString = amountToString(scheduler.paymentDetails?.amount);

    const methods = useForm<PayoutFormData>({
        defaultValues: {
            amount: initialAmountString,
            transferMethod: null,
            reference: scheduler.paymentDetails?.reference || "",
            scheduleName: scheduler.name || "",
            paymentFrequency: (scheduler.paymentFrequency as PaymentFrequency) || "Monthly",
            startDate: scheduler.startDate ? new Date(scheduler.startDate) : null,
            endDate: scheduler.endDate ? new Date(scheduler.endDate) : null,
            startMonth: scheduler.startDate ? new Date(scheduler.startDate) : null,
            endMonth: scheduler.endDate ? new Date(scheduler.endDate) : null,
            time: scheduler.transferTime ? new Date(`2000-01-01T${scheduler.transferTime}`) : null,
            transactionDate: null,
        },
    });

    const { watch, reset } = methods;
    const paymentFrequency = watch("paymentFrequency") || "Monthly";
    const transferAmount = parseFloat(amountToString(watch("amount")).replace(/[£€$,]/g, "")) || 0;
    const processingFee = scheduler.paymentDetails?.processingFee ?? PROCESSING_FEE;
    const totalAmount = scheduler.paymentDetails?.totalAmount ?? (transferAmount + processingFee);

    useEffect(() => {
        if (!scheduler?.id || transferMethodOptions.length === 0) return;

        const transferMethodId = scheduler.paymentDetails?.transferMethodId
            ? String(scheduler.paymentDetails.transferMethodId).trim()
            : "";
        const transferMethodName = (rowData as any)?.transferMethodName
            ? String((rowData as any).transferMethodName).trim()
            : "";

        const transferMethodOption =
            (transferMethodId
                ? (transferMethodOptions as any[]).find((opt) => String(opt._id).trim() === transferMethodId) ?? null
                : null) ??
            (transferMethodName
                ? (transferMethodOptions as any[]).find((opt) => String(opt.name).trim() === transferMethodName) ?? null
                : null);

        reset({
            amount: amountToString(scheduler.paymentDetails?.amount),
            transferMethod: transferMethodOption,
            reference: scheduler.paymentDetails?.reference || "",
            scheduleName: scheduler.name || "",
            paymentFrequency: (scheduler.paymentFrequency as PaymentFrequency) || "Monthly",
            startDate: scheduler.startDate ? new Date(scheduler.startDate) : null,
            endDate: scheduler.endDate ? new Date(scheduler.endDate) : null,
            startMonth: scheduler.startDate ? new Date(scheduler.startDate) : null,
            endMonth: scheduler.endDate ? new Date(scheduler.endDate) : null,
            time: scheduler.transferTime ? new Date(`2000-01-01T${scheduler.transferTime}`) : null,
            transactionDate: scheduler.effectivePeriod?.frequencyDetails || null,
        });
    }, [scheduler, reset, transferMethodOptions, rowData]);

    const formatDate = (date: Date | null | undefined): string =>
        date instanceof Date ? date.toLocaleDateString() : "-";

    const formatTime = (time: Date | null | undefined): string =>
        time instanceof Date
            ? time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
            : "-";

    const extractTimeFromFrequencyDetails = (details?: string | null): string | null => {
        if (!details) return null;
        const match = details.match(/At\s+([0-9]{1,2}:[0-9]{2}\s*(AM|PM)?)/i);
        return match ? match[1] : null;
    };

    const getDateValue = (formValue: Date | null, schedulerValue?: string | Date, index?: number): string => {
        if (formValue instanceof Date) return formatDate(formValue);
        if (schedulerValue) return formatDate(new Date(schedulerValue));
        return scheduler.effectivePeriod?.dateRange?.split(" - ")[index ?? 0] || "-";
    };

    const getStartMonth = () => getDateValue(watch("startMonth"), scheduler.startDate, 0);
    const getEndMonth = () => getDateValue(watch("endMonth"), scheduler.endDate, 1);
    const getStartDate = () => getDateValue(watch("startDate"), scheduler.startDate, 0);
    const getEndDate = () => getDateValue(watch("endDate"), scheduler.endDate, 1);
    const getTransactionDate = () => watch("transactionDate") || scheduler.effectivePeriod?.frequencyDetails || "-";

    const getTime = (): string => {
        const time = watch("time");
        if (time && time instanceof Date) {
            return formatTime(time);
        }

        if (scheduler.transferTime) {
            const timeStr = String(scheduler.transferTime);
            if (timeStr.includes(":")) {
                const [hours, minutes] = timeStr.split(":");
                const hour = parseInt(hours, 10);
                const min = minutes?.substring(0, 2) || "00";
                const period = hour >= 12 ? "PM" : "AM";
                const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
                return `${displayHour}:${min} ${period}`;
            }
        }

        const fromDetails = extractTimeFromFrequencyDetails(scheduler.effectivePeriod?.frequencyDetails);
        if (fromDetails) {
            return fromDetails;
        }

        return "-";
    };

    const getAmount = () => amountToString(scheduler.paymentDetails?.amount) || watch("amount") || "";
    const getScheduleName = () => scheduler.name || watch("scheduleName") || "";

    return {
        methods,
        watch,
        paymentFrequency,
        transferAmount,
        totalAmount,
        processingFee,
        getStartMonth,
        getEndMonth,
        getStartDate,
        getEndDate,
        getTransactionDate,
        getTime,
        getAmount,
        getScheduleName,
        transferMethodOptions,
    };
};
