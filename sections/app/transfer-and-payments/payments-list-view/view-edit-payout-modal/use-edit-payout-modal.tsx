"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import dayjs from "dayjs";
import toast from "react-hot-toast";
import type { PaymentFrequency, ViewEditPayoutModalProps } from "./view-edit-payout-modal.interface";
import { PROCESSING_FEE } from "./constants";
import { useEditPaymentSchedulerMutation } from "@root/services/app/payment-schedulers/payment-schedulers-api";
import { useGetServiceProviderPaymentMethodsQuery } from "@root/services/app/service-provider/service-provider-api";
import { DAY_OPTIONS } from "../../payout/payout.data";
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
    time: any | null;
    transactionDate: string | null;
    transferDays?: any[] | null;
};

type PaymentSchedulerRow = {
    id?: string | number;
    name?: string;
    paymentFrequency?: PaymentFrequency | string;
    startDate?: string | Date;
    endDate?: string | Date;
    transferTime?: string;
    transferDays?: any[];
    effectivePeriod?: {
        frequencyDetails?: string | null;
    } | null;
    paymentDetails?: {
        amount?: number | string;
        currencyCode?: string;
        reference?: string;
        provider?: string;
        totalAmount?: number;
        processingFee?: number;
        senderAccountId?: string;
        receiverAccountId?: string;
        transferMethodId?: string;
        purpose?: string;
    };
};

const mapTransferDaysToOptions = (transferDays?: any[] | null) => {
    if (!Array.isArray(transferDays) || transferDays.length === 0) return [];
    const ids = transferDays.map((d: any) => String(d?.id ?? d?._id ?? d ?? ""));
    const labels = transferDays.map((d: any) => typeof d === "string" && !/^\d+$/.test(d) ? d : (d?.label ?? "")).filter(Boolean);
    return DAY_OPTIONS.filter((opt) => ids.includes(opt._id) || labels.includes(opt.label));
};

export const useEditPayoutModal = ({ rowData, open }: Pick<ViewEditPayoutModalProps, "rowData" | "open">) => {
    const [editPaymentScheduler, { isLoading: isUpdating }] = useEditPaymentSchedulerMutation();
    const { data: paymentMethodsResponse } = useGetServiceProviderPaymentMethodsQuery({
        params: { currencyCode: "" },
    });
    const scheduler = useMemo(() => (rowData || {}) as PaymentSchedulerRow, [rowData]);

    const transferMethodOptions = useMemo(() => {
        const records = paymentMethodsResponse?.data?.records ?? [];
        return records
            .filter((pm: any) => pm?.id && (pm?.slug || pm?.name))
            .map((pm: any) => ({
                _id: String(pm.id),
                label: String(pm.slug || pm.name),
                name: String(pm.name || ""),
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
            startDate: scheduler.startDate ? dayjs(scheduler.startDate).toDate() : null,
            endDate: scheduler.endDate ? dayjs(scheduler.endDate).toDate() : null,
            startMonth: scheduler.startDate ? dayjs(scheduler.startDate).toDate() : null,
            endMonth: scheduler.endDate ? dayjs(scheduler.endDate).toDate() : null,
            time: scheduler.transferTime ? dayjs(`2000-01-01T${scheduler.transferTime}`) : null,
            transactionDate: null,
            transferDays: mapTransferDaysToOptions(scheduler.transferDays),
        },
    });

    const { watch, setValue, reset } = methods;
    const paymentFrequency = watch("paymentFrequency") || "Monthly";
    const transferAmount = parseFloat(amountToString(watch("amount")).replace(/[£€$,]/g, "")) || 0;
    const processingFee = scheduler.paymentDetails?.processingFee ?? PROCESSING_FEE;
    const totalAmount = scheduler.paymentDetails?.totalAmount ?? (transferAmount + processingFee);

    useEffect(() => {
        if (!scheduler?.id || transferMethodOptions.length === 0) return;

        const transferMethodId = scheduler.paymentDetails?.transferMethodId
            ? String(scheduler.paymentDetails.transferMethodId).trim()
            : "";
        const transferMethodName = (scheduler as any)?.transferMethodName
            ? String((scheduler as any).transferMethodName).trim()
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
            startDate: scheduler.startDate ? dayjs(scheduler.startDate).toDate() : null,
            endDate: scheduler.endDate ? dayjs(scheduler.endDate).toDate() : null,
            startMonth: scheduler.startDate ? dayjs(scheduler.startDate).toDate() : null,
            endMonth: scheduler.endDate ? dayjs(scheduler.endDate).toDate() : null,
            time: scheduler.transferTime ? dayjs(`2000-01-01T${scheduler.transferTime}`) : null,
            transactionDate: scheduler.effectivePeriod?.frequencyDetails || null,
            transferDays: mapTransferDaysToOptions(scheduler.transferDays),
        });
       
    }, [scheduler, reset, transferMethodOptions]);

    const handleChangeFrequency = (value: PaymentFrequency) => {
        setValue("paymentFrequency", value);
    };
    useEffect(() => {
        if (open) {
            const style = document.createElement("style");
            style.id = "equal-width-buttons";
            style.textContent = `
                .MuiDialogActions-root button {
                    flex: 1 !important;
                    width: auto !important;
                }
            `;
            document.head.appendChild(style);

            return () => {
                const existingStyle = document.getElementById("equal-width-buttons");
                if (existingStyle) {
                    existingStyle.remove();
                }
            };
        }
    }, [open]);

    const formatDate = (value: any) =>
        value ? dayjs(value).format("YYYY-MM-DD") : undefined;

    const formatTime = (value: any) =>
        value ? dayjs(value).format("HH:mm") : undefined;

    const handleSave = async () => {
        try {
            const formValues = watch();
            const frequency = formValues.paymentFrequency || "Monthly";
            const amountValue = parseFloat(amountToString(formValues.amount).replace(/[£€$,]/g, "")) || 0;
            const processingFeeValue = scheduler.paymentDetails?.processingFee ?? PROCESSING_FEE;
            const transferMethodLabelOrSlug = formValues.transferMethod?.label ? String(formValues.transferMethod.label).trim() : "";
            const inferredCurrencyCode =
                /_EUR$/i.test(transferMethodLabelOrSlug) ? "EUR" :
                /_GBP$/i.test(transferMethodLabelOrSlug) ? "GBP" :
                undefined;

            const payload: any = {
                senderAccountId: scheduler.paymentDetails?.senderAccountId || "",
                receiverAccountId: scheduler.paymentDetails?.receiverAccountId || "",
                currencyCode: inferredCurrencyCode || scheduler.paymentDetails?.currencyCode || "GBP",
                amount: amountValue,
                totalAmount: amountValue + processingFeeValue,
                processingFee: processingFeeValue,
                reference: formValues.reference || "",
                provider: scheduler.paymentDetails?.provider || "OpenPayd",
                transferMethodId: formValues.transferMethod?._id || scheduler.paymentDetails?.transferMethodId || "",
                purpose: scheduler.paymentDetails?.purpose || "",
                name: formValues.scheduleName || "",
                paymentFrequency: frequency,
            };

            if (frequency === "Daily" || frequency === "Weekly") {
                payload.startDate = formatDate(formValues.startDate);
                payload.endDate = formatDate(formValues.endDate);
                payload.transferTime = formatTime(formValues.time);
                if (frequency === "Weekly") {
                    const selectedTransferDays = Array.isArray(formValues.transferDays)
                        ? formValues.transferDays.map((d: any) => d?._id ?? d?.id ?? d)
                        : [];
                    payload.transferDays = selectedTransferDays.length > 0 ? selectedTransferDays : scheduler.transferDays || [];
                }
            } else if (frequency === "Monthly") {
                payload.startDate = formatDate(formValues.startMonth || formValues.startDate);
                payload.endDate = formatDate(formValues.endMonth || formValues.endDate);
                payload.transferTime = formatTime(formValues.time);
                const dayMatch = formValues.transactionDate?.match(/\d+/);
                payload.transferDays = dayMatch ? [dayMatch[0]] : scheduler.transferDays || [];
            }

            if (!scheduler.id) {
                toast.error("Payment scheduler ID is missing");
                return;
            }

            await editPaymentScheduler({ id: String(scheduler.id), body: payload }).unwrap();
            toast.success("Payment scheduler updated successfully");
        } catch (error: any) {
            toast.error(error?.data?.message || "Failed to update payment scheduler");
            throw error;
        }
    };

    const handleCancel = () => {
        reset();
    };

    return {
        methods,
        watch,
        setValue,
        reset,
        paymentFrequency,
        transferAmount,
        totalAmount,
        processingFee,
        handleSave,
        handleCancel,
        handleChangeFrequency,
        isUpdating,
        transferMethodOptions,
    };
};

