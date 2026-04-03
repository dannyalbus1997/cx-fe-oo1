"use client";
import { useState, useEffect } from "react";
import {
    getPayoutValidationSchema,
    DEFAULT_PAYOUT_FORM_VALUES,
} from "./payout.data";
import dayjs from "dayjs";
import { paths } from "@root/path";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { yupResolver } from "@hookform/resolvers/yup";
import type { PayoutFormValues } from "./payout.interface";
import { usePostPaymentSchedulerMutation } from "@root/services/app/payment-schedulers/payment-schedulers-api";
import { usePostPayoutMutation, usePostTransactionFeeMutation } from "@root/services/app/transfer-and-payments/transfer-and-payments-api";

const formatDate = (value?: any) =>
    value ? dayjs(value).format("YYYY-MM-DD") : undefined;

const formatTime = (value?: any) =>
    value ? dayjs(value).format("HH:mm") : undefined;

const AMOUNT_CLEANUP_REGEX = /[£€$,]/g;

export const usePayout = (onBack?: () => void) => {
    const router = useRouter();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [processingFee, setProcessingFee] = useState(0);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

    const [postTransactionFee] = usePostTransactionFeeMutation();
    const [postPayout, { isLoading: isPayoutLoading }] = usePostPayoutMutation();
    const [postPaymentScheduler, { isLoading: isPaymentSchedulerLoading }] = usePostPaymentSchedulerMutation();

    const methods = useForm<PayoutFormValues>({
        resolver: yupResolver(getPayoutValidationSchema()) as any,
        mode: "onChange",
        defaultValues: DEFAULT_PAYOUT_FORM_VALUES,
    });

    const { watch, setValue, handleSubmit } = methods;

    const formValues = watch();
    const {
        amount,
        currency,
        fromAccount,
        transferMethod,
        recurringPayment,
        paymentFrequency,
        beneficiaryAccount,
    } = formValues;

    const transferAmount = parseFloat(amount.replace(AMOUNT_CLEANUP_REGEX, "")) || 0;
    const totalAmount = transferAmount + processingFee;

    useEffect(() => {
        const fetchTransactionFee = async () => {
            if (transferMethod && fromAccount?.id && transferAmount > 0) {
                try {
                    const feeType = transferMethod?.slug ||
                        (transferMethod?.name && currency
                            ? `${transferMethod.name}_${currency}`
                            : undefined);

                    if (feeType) {
                        const response = await postTransactionFee({
                            body: {
                                accountId: fromAccount.id,
                                amount: transferAmount,
                                feeType: feeType,
                                direction: "outgoing",
                            },
                        }).unwrap();

                        if (response?.data?.processingFee !== undefined) {
                            setProcessingFee(response.data.processingFee);
                        }
                    }
                } catch {
                    setProcessingFee(0);
                }
            } else {
                setProcessingFee(0);
            }
        };
        fetchTransactionFee();
    }, [transferMethod, fromAccount?.id, transferAmount, currency, postTransactionFee]);

    const buildBasePaymentPayload = (data: PayoutFormValues) => ({
        senderAccountId: data?.fromAccount?.id,
        receiverAccountId: data?.beneficiaryAccount?.id,
        currencyCode: data.currency,
        amount,
        totalAmount,
        transferMethodId: (data as any)?.transferMethod?.id,
        purpose: (data as any)?.purpose?.label,
        reference: data.reference,
        processingFee,
        provider: data?.fromAccount?.serviceProvider?.name,
    });

    const buildSchedulePayload = (data: PayoutFormValues) => {
        const baseSchedule = {
            name: data?.name,
            paymentFrequency: data?.paymentFrequency,
            startDate: formatDate(data?.startDate) || formatDate(data?.startMonth),
            endDate: formatDate(data?.endDate) || formatDate(data?.endMonth),
            transferTime: formatTime(data?.transferTime),
        };

        if (data?.paymentFrequency === "Weekly") {
            return {
                ...baseSchedule,
                transferDays: data?.transferDays?.map(
                    (d: any) => d?._id ?? d?.id ?? d
                ),
            };
        }

        if (data?.paymentFrequency === "Monthly") {
            return {
                ...baseSchedule,
                transferDays: data?.transactionDate
                    ? [dayjs(data.transactionDate).format("DD")]
                    : undefined,
            };
        }
        return baseSchedule;
    };

    const onSubmit = async (data: PayoutFormValues) => {
        const basePayload = buildBasePaymentPayload(data);

        try {
            if (!data.recurringPayment) {
                await postPayout({ body: basePayload }).unwrap();
            } else {
                await postPaymentScheduler({
                    body: {
                        ...basePayload,
                        ...buildSchedulePayload(data),
                    },
                }).unwrap();
            }
            setIsModalOpen(false);
            setIsSuccessModalOpen(true);
        } catch { }
    };



    const handleFormSubmit = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);
    const handleCloseSuccessModal = () => setIsSuccessModalOpen(false);
    const handleConfirmPayment = async () => { await onSubmit(watch()) };

    const handleViewListing = () => {
        setIsSuccessModalOpen(false);
        router.push(paths.transferAndPayments);
    };

    const handleBack = () => {
        if (onBack) onBack();
        else router?.push(paths?.makePayment);
    };

    return {
        amount,
        methods,
        currency,
        setValue,
        formValues,
        handleBack,
        totalAmount,
        isModalOpen,
        fromAccount,
        handleSubmit,
        processingFee,
        transferAmount,
        isPayoutLoading,
        handleCloseModal,
        handleFormSubmit,
        recurringPayment,
        paymentFrequency,
        handleViewListing,
        beneficiaryAccount,
        isSuccessModalOpen,
        handleConfirmPayment,
        handleCloseSuccessModal,
        isPaymentSchedulerLoading,
        isSubmitting: isPayoutLoading || isPaymentSchedulerLoading,
    };
};
