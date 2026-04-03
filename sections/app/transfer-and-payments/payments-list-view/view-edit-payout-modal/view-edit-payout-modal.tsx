"use client";

import React, { useMemo } from "react";
import { Box, Grid2, Typography } from "@mui/material";
import { CustomModal, FormProvider } from "@root/components";
import type { ViewEditPayoutModalProps } from "./view-edit-payout-modal.interface";
import { acceptButtonStyles } from "./styles";
import { AccountCard } from "./shared";
import { ViewPayoutForm } from "./view-payout-form";
import { EditPayoutForm } from "./edit-payout-form";
import { ViewPayoutSkeleton } from "./view-payout-skeleton";
import { useViewPayoutModal } from "./use-view-payout-modal";
import { useEditPayoutModal } from "./use-edit-payout-modal";
import { useGetPaymentSchedulerByIdQuery } from "@root/services/app/payment-schedulers/payment-schedulers-api";
import { useGetServiceProviderPaymentMethodsQuery } from "@root/services/app/service-provider/service-provider-api";

const ViewEditPayoutModal: React.FC<ViewEditPayoutModalProps> = ({
    open,
    onClose,
    mode,
    id,
    rowData,
}) => {
    const isViewMode = mode === "view";
    const {
        data: schedulerData,
        refetch: refetchScheduler,
        isLoading: isSchedulerLoading,
        isFetching: isSchedulerFetching,
    } = useGetPaymentSchedulerByIdQuery(String(id ?? ""), {
        skip: !id || !open,
    });
    const isSchedulerBusy = isSchedulerLoading || isSchedulerFetching;
    const transformApiData = useMemo(() => {
        return (apiData: any) => {
            if (!apiData) return null;
            return {
                ...apiData,
              
                paymentDetails: {
                    ...apiData.paymentDetails,
                    amount: typeof apiData.paymentDetails?.amount === "number" 
                        ? String(apiData.paymentDetails.amount) 
                        : apiData.paymentDetails?.amount,
                },

                effectivePeriod: apiData.effectivePeriod || {
                    dateRange: apiData.startDate && apiData.endDate
                        ? `${new Date(apiData.startDate).toLocaleDateString()} - ${new Date(apiData.endDate).toLocaleDateString()}`
                        : "",
                    frequencyDetails: apiData.transferDays?.length 
                        ? `${apiData.paymentFrequency} on day ${apiData.transferDays[0]} at ${apiData.transferTime || ""}`
                        : "",
                },
            };
        };
    }, []);
    const rowDataToUse = useMemo(() => {
        if (isSchedulerBusy) return null;
        const fromApi = schedulerData?.data ? transformApiData(schedulerData.data) : null;
        if (!fromApi && !rowData) return null;

        // Prefer API data for all fields; fall back to rowData only for
        // non-account fields. From / Beneficiary accounts come strictly
        // from the detail API (ID-based). If API returns null, UI shows N/A.
        const base: any = fromApi ?? {};
        const fromRow: any = rowData ?? {};

        return {
            ...fromRow,
            ...base,
            fromAccount: base.fromAccount ?? null,
            beneficiaryAccount: base.beneficiaryAccount ?? null,
        };
    }, [isSchedulerBusy, schedulerData?.data, transformApiData, rowData]);

    const viewHook = useViewPayoutModal({ rowData: rowDataToUse });
    const editHook = useEditPayoutModal({ rowData: rowDataToUse, open });

    const {
        methods: viewMethods,
        paymentFrequency: viewPaymentFrequency,
        transferAmount: viewTransferAmount,
        totalAmount: viewTotalAmount,
        processingFee: viewProcessingFee,
        getStartMonth,
        getEndMonth,
        getStartDate,
        getEndDate,
        getTransactionDate,
        getTime,
        getAmount,
        getScheduleName,
        transferMethodOptions: viewTransferMethodOptions,
    } = viewHook;

    const {
        methods: editMethods,
        paymentFrequency: editPaymentFrequency,
        transferAmount: editTransferAmount,
        totalAmount: editTotalAmount,
        processingFee: editProcessingFee,
        handleSave: editHandleSave,
        handleCancel: editHandleCancel,
        isUpdating: editIsUpdating,
        handleChangeFrequency,
        transferMethodOptions,
    } = editHook;

    const methods = isViewMode ? viewMethods : editMethods;
    const paymentFrequency = isViewMode ? viewPaymentFrequency : editPaymentFrequency;
    const transferAmount = isViewMode ? viewTransferAmount : editTransferAmount;
    const totalAmount = isViewMode ? viewTotalAmount : editTotalAmount;
    const processingFee = isViewMode ? viewProcessingFee : editProcessingFee;

    const { data: paymentMethodsResponse } = useGetServiceProviderPaymentMethodsQuery({
        params: { currencyCode: "" },
    });
    const transferMethodIdToSlug = useMemo(() => {
        const map = new Map<string, string>();
        const records = paymentMethodsResponse?.data?.records ?? [];
        for (const pm of records as any[]) {
            if (pm?.id && pm?.slug) map.set(String(pm.id).trim(), String(pm.slug).trim());
        }
        return map;
    }, [paymentMethodsResponse]);

    const handleSave = async () => {
        try {
            await editHandleSave();
            if (id) {
                refetchScheduler();
            }
            onClose();
        } catch {
        }
    };

    const handleCancel = () => {
        if (!isViewMode) {
            editHandleCancel();
        }
        onClose();
    };

    const transferMethodLabel = (methods as any)?.watch?.("transferMethod")?.label as string | undefined;
    const currencyFromTransferMethod = useMemo((): string | null => {
        const transferMethodId = rowDataToUse?.paymentDetails?.transferMethodId
            ? String(rowDataToUse.paymentDetails.transferMethodId).trim()
            : "";
        const slug = transferMethodId ? transferMethodIdToSlug.get(transferMethodId) : undefined;
        const fromSlugOrLabel = slug || transferMethodLabel || "";
        if (!fromSlugOrLabel) return null;
        if (/_EUR$/i.test(fromSlugOrLabel)) return "EUR";
        if (/_GBP$/i.test(fromSlugOrLabel)) return "GBP";
        return null;
    }, [rowDataToUse?.paymentDetails?.transferMethodId, transferMethodIdToSlug, transferMethodLabel]);
    const currencyCodeForFlag = currencyFromTransferMethod ?? rowDataToUse?.paymentDetails?.currencyCode ?? null;

    const fromAccount = rowDataToUse?.fromAccount
        ? {
              accountNumber: rowDataToUse.fromAccount.iban,
              swiftBic: rowDataToUse.fromAccount.bic,
              flag: rowDataToUse.fromAccount.flag,
          }
        : null;

    const beneficiaryAccount = rowDataToUse?.beneficiaryAccount
        ? {
              accountNumber: rowDataToUse.beneficiaryAccount.iban,
              swiftBic: rowDataToUse.beneficiaryAccount.bic,
              flag: rowDataToUse.beneficiaryAccount.flag,
          }
        : null;

    return (
        <CustomModal
            open={open}
            onClose={handleCancel}
            title={isViewMode ? "View Scheduled Payout" : "Edit Scheduled Payout"}
            acceptText={isViewMode ? undefined : "Save"}
            rejectText={isViewMode ? undefined : "Cancel"}
            onAccept={isViewMode ? undefined : methods.handleSubmit(handleSave)}
            onReject={isViewMode ? undefined : handleCancel}
            hideAcceptBtn={isViewMode}
            hideCancelBtn={isViewMode}
            acceptButtonProps={{
                sx: acceptButtonStyles,
                loading: !isViewMode ? editIsUpdating : false,
                disabled: !isViewMode ? editIsUpdating : false,
            }}
            maxWidth="sm"
            paperSx={{ maxWidth: 650 }}
        >
            {isSchedulerBusy ? (
                <ViewPayoutSkeleton />
            ) : (
                <FormProvider methods={methods}>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 1.5, sm: 2 } }}>
                        <Grid2 container spacing={{ xs: 1.5, sm: 2 }}>
                            <Grid2 size={{ xs: 12, sm: 12, md: 6 }}>
                                <Box>
                                    <Typography
                                        variant="textSmMedium"
                                        color="grayscale.600"
                                        sx={{ mb: { xs: 1, sm: 1.5 } }}
                                    >
                                        From Account
                                    </Typography>
                                    <AccountCard account={fromAccount as any} currencyCode={currencyCodeForFlag} />
                                </Box>
                            </Grid2>
                            <Grid2 size={{ xs: 12, sm: 12, md: 6 }}>
                                <Box>
                                    <Typography
                                        variant="textSmMedium"
                                        color="grayscale.600"
                                        sx={{ mb: { xs: 1, sm: 1.5 } }}
                                    >
                                        Beneficiary Account
                                    </Typography>
                                    <AccountCard account={beneficiaryAccount} beneficiaryName={rowDataToUse?.beneficiaryAccount?.friendlyName} currencyCode={currencyCodeForFlag} />
                                </Box>
                            </Grid2>
                        </Grid2>
                        {isViewMode ? (
                            <ViewPayoutForm
                                rowData={rowDataToUse}
                                paymentFrequency={paymentFrequency}
                                transferAmount={transferAmount}
                                processingFee={processingFee}
                                totalAmount={totalAmount}
                                getStartMonth={getStartMonth}
                                getEndMonth={getEndMonth}
                                getStartDate={getStartDate}
                                getEndDate={getEndDate}
                                getTransactionDate={getTransactionDate}
                                getTime={getTime}
                                getAmount={getAmount}
                                getScheduleName={getScheduleName}
                                transferMethodOptions={viewTransferMethodOptions}
                            />
                        ) : (
                            <EditPayoutForm
                                paymentFrequency={paymentFrequency}
                                transferAmount={transferAmount}
                                processingFee={processingFee}
                                totalAmount={totalAmount}
                                handleChangeFrequency={handleChangeFrequency}
                                transferMethodOptions={transferMethodOptions}
                            />
                        )}
                    </Box>
                </FormProvider>
            )}
        </CustomModal>
    );
};
export default ViewEditPayoutModal;
