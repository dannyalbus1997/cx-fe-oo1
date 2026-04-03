"use client";

import React from "react";
import { Box, Stack, Typography, Grid2 } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import WatchLaterRoundedIcon from "@mui/icons-material/WatchLaterRounded";
import { DateRangeIcon } from "@root/components/icons";
import {
    RHFTextField,
    SearchableSelect,
    CustomLabel,
} from "@root/components";
import { FREQUENCY_OPTIONS } from "./constants";
import {
    getTextFieldStyles,
    getSelectStyles,
    viewModeFieldBoxStyles,
    getFrequencyButtonStyles,
    frequencyContainerStyles,
    frequencyLabelContainerStyles,
    viewModeDateFieldStyles,
} from "./styles";
import { PaymentSummary } from "./shared";
import type { PaymentFrequency } from "./view-edit-payout-modal.interface";
import { DAY_OPTIONS } from "../../payout/payout.data";

const DAY_LABEL_TO_SHORT: Record<string, string> = {
    Monday: "Mon", Tuesday: "Tue", Wednesday: "Wed", Thursday: "Thu",
    Friday: "Fri", Saturday: "Sat", Sunday: "Sun",
};

interface ViewPayoutFormProps {
    rowData: any;
    paymentFrequency: PaymentFrequency;
    transferAmount: number;
    processingFee: number;
    totalAmount: number;
    getStartMonth: () => string;
    getEndMonth: () => string;
    getStartDate: () => string;
    getEndDate: () => string;
    getTransactionDate: () => string;
    getTime: () => string;
    getAmount: () => string;
    getScheduleName: () => string;
    transferMethodOptions: Array<{ _id: string; label: string }>;
}

export const ViewPayoutForm: React.FC<ViewPayoutFormProps> = ({
    rowData,
    paymentFrequency,
    transferAmount,
    processingFee,
    totalAmount,
    getStartMonth,
    getEndMonth,
    getStartDate,
    getEndDate,
    getTransactionDate,
    getTime,
    getAmount,
    getScheduleName,
    transferMethodOptions,
}) => {
    const transferDaysText = (() => {
        const raw = rowData?.transferDays;
        if (!Array.isArray(raw) || raw.length === 0) return "-";
        const resolved = raw.map((d: any) => {
            if (d == null) return null;
            const id = String(d?.id ?? d?._id ?? d);
            const opt = DAY_OPTIONS.find((o) => String(o._id) === id);
            if (opt) return opt;
            if (typeof d === "string") {
                const byLabel = DAY_OPTIONS.find((o) => o.label === d);
                return byLabel ?? { _id: "", label: d };
            }
            return { _id: id, label: String(d?.label ?? d) };
        }).filter(Boolean) as Array<{ _id: string; label: string }>;
        const ordered = DAY_OPTIONS.filter((o) => resolved.some((r) => r._id === o._id || r.label === o.label));
        return ordered.length > 0 ? ordered.map((o) => DAY_LABEL_TO_SHORT[o.label] ?? o.label.slice(0, 3)).join(", ") : "-";
    })();
    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 1.5, sm: 2 } }}>
            <Stack spacing={{ xs: 1.5, sm: 2 }}>
                <Box>
                    <RHFTextField
                        label="Amount"
                        name="amount"
                        placeholder="£ 1200"
                        fullWidth
                        size="small"
                        disabled={true}
                        sx={getTextFieldStyles(true)}
                        value={getAmount()}
                    />
                </Box>
                <Box>
                    <SearchableSelect
                        label="Transfer Method"
                        name="transferMethod"
                        options={transferMethodOptions}
                        placeholder="Select"
                        getOptionLabel={(option: any) => option?.label ?? ""}
                        isOptionEqualToValue={(option, value) =>
                            option?._id === value?._id || option?.label === value?.label
                        }
                        fullWidth
                        size="small"
                        sx={getSelectStyles(true) as any}
                        disabled={true}
                    />
                </Box>
                <Box>
                    <RHFTextField
                        label="Reference"
                        name="reference"
                        placeholder="KATS5142412"
                        fullWidth
                        size="small"
                        disabled={true}
                        sx={getTextFieldStyles(true)}
                        value={rowData?.paymentDetails?.reference || ""}
                    />
                </Box>
            </Stack>

            <PaymentSummary
                transferAmount={transferAmount}
                processingFee={processingFee}
                totalAmount={totalAmount}
            />

            <Box
                border="1px solid"
                borderColor="grayscale.300"
                borderRadius="16px"
                p={{ xs: 1.5, sm: 2 }}
            >
                <Box>
                    <CustomLabel label="Schedule Name" />
                    <RHFTextField
                        name="scheduleName"
                        placeholder="Enter schedule name"
                        fullWidth
                        size="small"
                        disabled={true}
                        sx={getTextFieldStyles(true)}
                        value={getScheduleName()}
                    />
                </Box>
                <Box sx={frequencyLabelContainerStyles}>
                    <CustomLabel label="Payment Frequency" />
                    <Box sx={frequencyContainerStyles}>
                        {FREQUENCY_OPTIONS.map((option) => {
                            const isSelected = paymentFrequency === option.value;
                            return (
                                <Box
                                    key={option.value}
                                    sx={getFrequencyButtonStyles(isSelected, true)}
                                >
                                    {option.label}
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
                {paymentFrequency === "Monthly" ? (
                    <Box>
                        <Grid2 container spacing={{ xs: 1.5, sm: 2 }}>
                            <Grid2 size={{ xs: 12, sm: 6 }}>
                                <Box>
                                    <CustomLabel label="Start Month" />
                                    <Box sx={viewModeFieldBoxStyles}>
                                        <Typography variant="body2">
                                            {getStartMonth()}
                                        </Typography>
                                        <DateRangeIcon iconColor="grayscale.500" sx={{ fontSize: 20 }} />
                                    </Box>
                                </Box>
                            </Grid2>
                            <Grid2 size={{ xs: 12, sm: 6 }}>
                                <Box>
                                    <CustomLabel label="End Month" />
                                    <Box sx={viewModeFieldBoxStyles}>
                                        <Typography variant="body2">
                                            {getEndMonth()}
                                        </Typography>
                                        <DateRangeIcon iconColor="grayscale.500" sx={{ fontSize: 20 }} />
                                    </Box>
                                </Box>
                            </Grid2>
                            <Grid2 size={{ xs: 12, sm: 6 }}>
                                <Box>
                                    <CustomLabel label="Transaction Date" />
                                    <Box sx={viewModeFieldBoxStyles}>
                                        <Typography variant="body2">
                                            {getTransactionDate()}
                                        </Typography>
                                        <DateRangeIcon iconColor="grayscale.500" sx={{ fontSize: 20 }} />
                                    </Box>
                                </Box>
                            </Grid2>
                            <Grid2 size={{ xs: 12, sm: 6 }}>
                                <Box>
                                    <Stack direction="row" spacing={0.5} alignItems="center">
                                        <CustomLabel label="Time" />
                                        <InfoOutlinedIcon
                                            sx={{ fontSize: 16, color: "grayscale.500" }}
                                        />
                                    </Stack>
                                    <Box sx={viewModeFieldBoxStyles}>
                                        <Typography variant="body2">
                                            {getTime()}
                                        </Typography>
                                        <WatchLaterRoundedIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                    </Box>
                                </Box>
                            </Grid2>
                        </Grid2>
                    </Box>
                ) : paymentFrequency === "Weekly" ? (
                    <Grid2 container spacing={{ xs: 1.5, sm: 2 }}>
                        <Grid2 size={{ xs: 12, sm: 6 }}>
                            <Box>
                                <CustomLabel label="Start Date" />
                                <Box sx={viewModeDateFieldStyles}>
                                    <Typography variant="body2">
                                        {getStartDate()}
                                    </Typography>
                                    <DateRangeIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                </Box>
                            </Box>
                        </Grid2>
                        <Grid2 size={{ xs: 12, sm: 6 }}>
                            <Box>
                                <CustomLabel label="End Date" />
                                <Box sx={viewModeDateFieldStyles}>
                                    <Typography variant="body2">
                                        {getEndDate()}
                                    </Typography>
                                    <DateRangeIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                </Box>
                            </Box>
                        </Grid2>
                        <Grid2 size={{ xs: 12, sm: 6 }}>
                            <Box>
                                <CustomLabel label="Select Days" />
                                <Box sx={viewModeDateFieldStyles}>
                                    <Typography variant="body2">
                                        {transferDaysText}
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid2>
                        <Grid2 size={{ xs: 12, sm: 6 }}>
                            <Box>
                                <Stack direction="row" spacing={0.5} alignItems="center" mb={0}>
                                    <CustomLabel label="Time" />
                                    <InfoOutlinedIcon
                                        sx={{ fontSize: 16, color: "grayscale.500" }}
                                    />
                                </Stack>
                                <Box sx={viewModeDateFieldStyles}>
                                    <Typography variant="body2">
                                        {getTime()}
                                    </Typography>
                                    <WatchLaterRoundedIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                </Box>
                            </Box>
                        </Grid2>
                    </Grid2>
                ) : (
                    <Grid2 container spacing={{ xs: 1.5, sm: 2 }}>
                        <Grid2 size={{ xs: 12, sm: 4 }}>
                            <Box>
                                <CustomLabel label="Start Date" />
                                <Box sx={viewModeDateFieldStyles}>
                                    <Typography variant="body2">
                                        {getStartDate()}
                                    </Typography>
                                    <DateRangeIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                </Box>
                            </Box>
                        </Grid2>
                        <Grid2 size={{ xs: 12, sm: 4 }}>
                            <Box>
                                <CustomLabel label="End Date" />
                                <Box sx={viewModeDateFieldStyles}>
                                    <Typography variant="body2">
                                        {getEndDate()}
                                    </Typography>
                                    <DateRangeIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                </Box>
                            </Box>
                        </Grid2>
                        <Grid2 size={{ xs: 12, sm: 4 }}>
                            <Box>
                                <Stack direction="row" spacing={0.5} alignItems="center" mb={0}>
                                    <CustomLabel label="Time" />
                                    <InfoOutlinedIcon
                                        sx={{ fontSize: 16, color: "grayscale.500" }}
                                    />
                                </Stack>
                                <Box sx={viewModeDateFieldStyles}>
                                    <Typography variant="body2">
                                        {getTime()}
                                    </Typography>
                                    <WatchLaterRoundedIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                </Box>
                            </Box>
                        </Grid2>
                    </Grid2>
                )}
            </Box>
        </Box>
    );
};

