"use client";

import React from "react";
import { Box, Stack, Grid2, InputAdornment } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import WatchLaterRoundedIcon from "@mui/icons-material/WatchLaterRounded";
import {
    RHFTextField,
    SearchableSelect,
    SearchableSelectMultiple,
    RhfDatePicker,
    RHFOnlyTimePicker,
    CustomLabel,
} from "@root/components";
import { FREQUENCY_OPTIONS } from "./constants";
import {
    getTextFieldStyles,
    getSelectStyles,
    commonPickerStyles,
    getFrequencyButtonStyles,
    frequencyContainerStyles,
    frequencyLabelContainerStyles,
} from "./styles";
import { PaymentSummary } from "./shared";
import { DAY_OPTIONS } from "../../payout/payout.data";
import type { PaymentFrequency } from "./view-edit-payout-modal.interface";

interface EditPayoutFormProps {
    paymentFrequency: PaymentFrequency;
    transferAmount: number;
    processingFee: number;
    totalAmount: number;
    handleChangeFrequency: (value: PaymentFrequency) => void;
    transferMethodOptions: Array<{ _id: string; label: string }>;
}

export const EditPayoutForm: React.FC<EditPayoutFormProps> = ({
    paymentFrequency,
    transferAmount,
    processingFee,
    totalAmount,
    handleChangeFrequency,
    transferMethodOptions,
}) => {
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
                        disabled={false}
                        sx={getTextFieldStyles(false)}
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
                        sx={getSelectStyles(false) as any}
                        disabled={false}
                    />
                </Box>
                <Box>
                    <RHFTextField
                        label="Reference"
                        name="reference"
                        placeholder="KATS5142412"
                        fullWidth
                        size="small"
                        disabled={false}
                        sx={getTextFieldStyles(false)}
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
                        disabled={false}
                        sx={getTextFieldStyles(false)}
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
                                    onClick={() => handleChangeFrequency(option.value)}
                                    sx={getFrequencyButtonStyles(isSelected, false)}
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
                                    <Box sx={{ mt: 0.5 }}>
                                        <RhfDatePicker
                                            name="startMonth"
                                            fullWidth
                                            size="small"
                                            disabled={false}
                                            other={{ sx: commonPickerStyles }}
                                        />
                                    </Box>
                                </Box>
                            </Grid2>
                            <Grid2 size={{ xs: 12, sm: 6 }}>
                                <Box>
                                    <CustomLabel label="End Month" />
                                    <Box sx={{ mt: 0.5 }}>
                                        <RhfDatePicker
                                            name="endMonth"
                                            fullWidth
                                            size="small"
                                            disabled={false}
                                            other={{ sx: commonPickerStyles }}
                                        />
                                    </Box>
                                </Box>
                            </Grid2>
                            <Grid2 size={{ xs: 12, sm: 6 }}>
                                <Box>
                                    <CustomLabel label="Transaction Date" />
                                    <Box sx={{ mt: 0.5 }}>
                                        <RHFTextField
                                            name="transactionDate"
                                            placeholder="15th of every month"
                                            fullWidth
                                            size="small"
                                            disabled={false}
                                            sx={getTextFieldStyles(false)}
                                        />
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
                                    <Box sx={{ mt: 0.5 }}>
                                        <RHFOnlyTimePicker
                                            name="time"
                                            required={false}
                                            fullWidth
                                            size="small"
                                            disabled={false}
                                            other={{
                                                sx: commonPickerStyles,
                                                slotProps: {
                                                    textField: {
                                                        slotProps: {
                                                            input: {
                                                                endAdornment: (
                                                                    <InputAdornment position="end">
                                                                        <WatchLaterRoundedIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                                                    </InputAdornment>
                                                                ),
                                                            },
                                                        },
                                                    },
                                                },
                                            }}
                                        />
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
                                <Box sx={{ mt: 0.5 }}>
                                    <RhfDatePicker
                                        name="startDate"
                                        fullWidth
                                        size="small"
                                        disabled={false}
                                        other={{ sx: commonPickerStyles }}
                                    />
                                </Box>
                            </Box>
                        </Grid2>
                        <Grid2 size={{ xs: 12, sm: 6 }}>
                            <Box>
                                <CustomLabel label="End Date" />
                                <Box sx={{ mt: 0.5 }}>
                                    <RhfDatePicker
                                        name="endDate"
                                        fullWidth
                                        size="small"
                                        disabled={false}
                                        other={{ sx: commonPickerStyles }}
                                    />
                                </Box>
                            </Box>
                        </Grid2>
                        <Grid2 size={{ xs: 12, sm: 6 }}>
                            <Box>
                                <CustomLabel label="Select Days" />
                                <Box sx={{ mt: 0.5 }}>
                                    <SearchableSelectMultiple
                                        name="transferDays"
                                        options={DAY_OPTIONS}
                                        placeholder="Select days"
                                        getOptionLabel={(option: any) => option?.label || ""}
                                        isOptionEqualToValue={(option: any, value: any) =>
                                            option?._id === value?._id
                                        }
                                        size="small"
                                    />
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
                                <Box sx={{ mt: 0.5 }}>
                                    <RHFOnlyTimePicker
                                        name="time"
                                        required={false}
                                        fullWidth
                                        size="small"
                                        disabled={false}
                                        other={{
                                            sx: commonPickerStyles,
                                            slotProps: {
                                                textField: {
                                                    slotProps: {
                                                        input: {
                                                            endAdornment: (
                                                                <InputAdornment position="end">
                                                                    <WatchLaterRoundedIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                                                </InputAdornment>
                                                            ),
                                                        },
                                                    },
                                                },
                                            },
                                        }}
                                    />
                                </Box>
                            </Box>
                        </Grid2>
                    </Grid2>
                ) : (
                    <Grid2 container spacing={{ xs: 1.5, sm: 2 }}>
                        <Grid2 size={{ xs: 12, sm: 4 }}>
                            <Box>
                                <CustomLabel label="Start Date" />
                                <Box sx={{ mt: 0.5 }}>
                                    <RhfDatePicker
                                        name="startDate"
                                        fullWidth
                                        size="small"
                                        disabled={false}
                                        other={{ sx: commonPickerStyles }}
                                    />
                                </Box>
                            </Box>
                        </Grid2>
                        <Grid2 size={{ xs: 12, sm: 4 }}>
                            <Box>
                                <CustomLabel label="End Date" />
                                <Box sx={{ mt: 0.5 }}>
                                    <RhfDatePicker
                                        name="endDate"
                                        fullWidth
                                        size="small"
                                        disabled={false}
                                        other={{ sx: commonPickerStyles }}
                                    />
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
                                <Box sx={{ mt: 0.5 }}>
                                    <RHFOnlyTimePicker
                                        name="time"
                                        required={false}
                                        fullWidth
                                        size="small"
                                        disabled={false}
                                        other={{
                                            sx: commonPickerStyles,
                                            slotProps: {
                                                textField: {
                                                    slotProps: {
                                                        input: {
                                                            endAdornment: (
                                                                <InputAdornment position="end">
                                                                    <WatchLaterRoundedIcon sx={{ fontSize: 20, color: "grayscale.500" }} />
                                                                </InputAdornment>
                                                            ),
                                                        },
                                                    },
                                                },
                                            },
                                        }}
                                    />
                                </Box>
                            </Box>
                        </Grid2>
                    </Grid2>
                )}
            </Box>
        </Box>
    );
};

