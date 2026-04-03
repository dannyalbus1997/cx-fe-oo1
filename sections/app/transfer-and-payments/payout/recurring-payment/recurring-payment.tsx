"use client";

import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import { useFormContext } from "react-hook-form";
import {
    BoxLayout,
    StackLayout,
    CustomLabel,
    SwitchField,
    RHFTextField,
    RhfDatePicker,
    ItemGridLayout,
    CustomTypography,
    RHFOnlyTimePicker,
    ContainerGridLayout,
    SearchableSelectMultiple,
} from "@root/components";
import { DAY_OPTIONS } from "../payout.data";
import { payoutStyles } from "../payout.style";
import type { PaymentFrequency } from "../payout.interface";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import type { RecurringPaymentProps } from "./recurring-payment.interface";
import { PAYMENT_FREQUENCIES, PAYMENT_TYPES } from "@root/constants/strings";

dayjs.extend(isBetween);

export const RecurringPayment: React.FC<RecurringPaymentProps> = ({
    paymentType = PAYMENT_TYPES?.PAYOUT,
    recurringPayment,
    paymentFrequency,
    setValue,
}) => {
    const { watch } = useFormContext();

    const startMonth = watch("startMonth");
    const endMonth = watch("endMonth");

    const minTransactionDate = startMonth
        ? dayjs(startMonth).startOf("month")
        : undefined;

    const maxTransactionDate = endMonth
        ? dayjs(endMonth).endOf("month")
        : undefined;

    const shouldDisableMonth = (month: dayjs.Dayjs) => {
        if (!startMonth || !endMonth) return false;

        const start = dayjs(startMonth).startOf("month");
        const end = dayjs(endMonth).endOf("month");
        const monthStart = month.startOf("month");

        return monthStart.isBefore(start, "month") || monthStart.isAfter(end, "month");
    };

    const shouldDisableDate = (date: dayjs.Dayjs) => {
        if (!startMonth || !endMonth) return false;

        const min = dayjs(startMonth).startOf("month");
        const max = dayjs(endMonth).endOf("month");

        const isOutsideRange = !date.isBetween(min, max, "day", "[]");

        const dayOfMonth = date.date();
        const isExcludedDay = dayOfMonth >= 29;
        return isOutsideRange || isExcludedDay;
    };

    if (paymentType !== PAYMENT_TYPES?.PAYOUT) return null;

    return (
        <>
            <StackLayout
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <BoxLayout>
                    <CustomTypography
                        variant="textSmMedium"
                        color="primary.dark"
                        customStyles={payoutStyles?.recurringPaymentDescription}
                    >
                        Recurring Payment
                    </CustomTypography>
                    <CustomTypography variant="textSm" color="primary.dark">
                        Schedule automatic transfers.
                    </CustomTypography>
                </BoxLayout>
                <SwitchField
                    checked={recurringPayment}
                    onChange={(event) =>
                        setValue(
                            "recurringPayment",
                            (event.target as HTMLInputElement)?.checked
                        )
                    }
                />
            </StackLayout>

            {recurringPayment && (
                <BoxLayout customStyles={payoutStyles?.scheduleDetailsContainer}>
                    <BoxLayout>
                        <RHFTextField
                            label="Schedule Name"
                            required
                            name="name"
                            placeholder="Enter schedule name"
                            fullWidth
                            size="small"
                        />
                    </BoxLayout>
                    <BoxLayout>
                        <BoxLayout customStyles={payoutStyles?.frequencySelectorContainer}>
                            <CustomLabel label="Payment Frequency" />
                            <BoxLayout
                                customStyles={payoutStyles?.frequencyOptionsContainer}
                            >
                                {(["Daily", "Weekly", "Monthly"] as PaymentFrequency[]).map(
                                    (option) => {
                                        const isSelected = paymentFrequency === option;
                                        return (
                                            <BoxLayout
                                                key={option}
                                                onClick={() => setValue("paymentFrequency", option)}
                                                customStyles={payoutStyles?.frequencyOption(
                                                    isSelected
                                                )}
                                            >
                                                {option}
                                            </BoxLayout>
                                        );
                                    }
                                )}
                            </BoxLayout>
                        </BoxLayout>
                        {paymentFrequency === PAYMENT_FREQUENCIES?.DAILY && (
                            <ContainerGridLayout spacing={2}>
                                <ItemGridLayout xs={12} md={4}>
                                    <RhfDatePicker
                                        name="startDate"
                                        label="Start Date"
                                        required
                                        other={{
                                            fullWidth: true,
                                            placeholder: "Start date",
                                            size: "small",
                                        }}
                                    />
                                </ItemGridLayout>
                                <ItemGridLayout xs={12} md={4}>
                                    <RhfDatePicker
                                        name="endDate"
                                        label="End Date"
                                        required
                                        other={{
                                            fullWidth: true,
                                            placeholder: "End date",
                                            size: "small",
                                        }}
                                    />
                                </ItemGridLayout>
                                <ItemGridLayout xs={12} md={4}>
                                    <RHFOnlyTimePicker
                                        name="transferTime"
                                        label="Time"
                                        required
                                        other={{
                                            fullWidth: true,
                                            size: "small",
                                        }}
                                    />
                                </ItemGridLayout>
                            </ContainerGridLayout>
                        )}

                        {paymentFrequency === PAYMENT_FREQUENCIES?.WEEKLY && (
                            <ContainerGridLayout spacing={2}>
                                <ItemGridLayout xs={12} md={6}>
                                    <RhfDatePicker
                                        name="startDate"
                                        label="Start Date"
                                        required
                                        other={{
                                            fullWidth: true,
                                            placeholder: "Start date",
                                            size: "small",
                                        }}
                                    />
                                </ItemGridLayout>
                                <ItemGridLayout xs={12} md={6}>
                                    <RhfDatePicker
                                        name="endDate"
                                        label="End Date"
                                        required
                                        other={{
                                            fullWidth: true,
                                            placeholder: "End date",
                                            size: "small",
                                        }}
                                    />
                                </ItemGridLayout>
                                <ItemGridLayout xs={12} md={6}>
                                    <BoxLayout>
                                        <CustomLabel label="Select Days" required />
                                        <SearchableSelectMultiple
                                            name="transferDays"
                                            options={DAY_OPTIONS}
                                            placeholder="Select days"
                                            getOptionLabel={(option: any) => option?.label || ""}
                                            isOptionEqualToValue={(option: any, value: any) => option?._id === value?._id}
                                            size="small"
                                        />
                                    </BoxLayout>
                                </ItemGridLayout>
                                <ItemGridLayout xs={12} md={6}>
                                    <RHFOnlyTimePicker
                                        name="transferTime"
                                        label="Time"
                                        required
                                        other={{
                                            fullWidth: true,
                                            size: "small",
                                        }}
                                    />
                                </ItemGridLayout>
                            </ContainerGridLayout>
                        )}

                        {paymentFrequency === PAYMENT_FREQUENCIES?.MONTHLY && (
                            <ContainerGridLayout spacing={2}>
                                <ItemGridLayout xs={12} md={6}>
                                    <RhfDatePicker
                                        name="startMonth"
                                        label="Start Month"
                                        required
                                        monthYearOnly
                                        other={{
                                            fullWidth: true,
                                            placeholder: "Select",
                                            size: "small",
                                        }}
                                    />
                                </ItemGridLayout>
                                <ItemGridLayout xs={12} md={6}>
                                    <RhfDatePicker
                                        name="endMonth"
                                        label="End Month"
                                        required
                                        monthYearOnly
                                        other={{
                                            fullWidth: true,
                                            placeholder: "Select",
                                            size: "small",
                                        }}
                                    />
                                </ItemGridLayout>
                                <ItemGridLayout xs={12} md={6}>
                                    <RhfDatePicker
                                        name="transactionDate"
                                        label="Transaction Date"
                                        required
                                        dateOnly
                                        disabled={!startMonth || !endMonth}
                                        minDate={minTransactionDate}
                                        maxDate={maxTransactionDate}
                                        shouldDisableMonth={shouldDisableMonth}
                                        shouldDisableDate={shouldDisableDate}
                                        other={{
                                            fullWidth: true,
                                            placeholder: "Select date",
                                            size: "small",
                                        }}
                                    />

                                    <BoxLayout
                                        customStyles={{
                                            mt: 1,
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1,
                                            p: 0.5,
                                            borderRadius: "8px",
                                            bgcolor: "primary.50",
                                            border: "1px solid",
                                            borderColor: "primary.200",
                                        }}
                                    >
                                        <InfoOutlinedIcon
                                            sx={{
                                                fontSize: 20,
                                                color: "primary.700",
                                                flexShrink: 0,
                                            }}
                                        />
                                        <CustomTypography
                                            variant="textSm"
                                            color="grayscale.700"
                                        >
                                            To avoid issues with shorter months, days 29-31 are excluded.
                                        </CustomTypography>
                                    </BoxLayout>
                                </ItemGridLayout>
                                <ItemGridLayout xs={12} md={6}>
                                    <RHFOnlyTimePicker
                                        name="transferTime"
                                        label="Time"
                                        required
                                        other={{
                                            fullWidth: true,
                                            size: "small",
                                        }}
                                    />
                                </ItemGridLayout>
                            </ContainerGridLayout>
                        )}
                    </BoxLayout>
                </BoxLayout>
            )}
        </>
    );
};
