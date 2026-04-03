import React from "react";
import { Box, Stack, Typography, Divider } from "@mui/material";
import { paymentSummaryBoxStyles } from "../styles";

interface PaymentSummaryProps {
    transferAmount: number;
    processingFee: number;
    totalAmount: number;
}
export const PaymentSummary: React.FC<PaymentSummaryProps> = ({
    transferAmount,
    processingFee,
    totalAmount,
}) => {
    return (
        <Box sx={paymentSummaryBoxStyles}>
            <Typography
                variant="textSmMedium"
                color="grayscale.700"
                sx={{ mb: { xs: 1, sm: 1.5 } }}
            >
                Payment Summary
            </Typography>
            <Stack spacing={1}>
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                >
                    <Typography variant="textSm" color="grayscale.600">
                        Transfer Amount
                    </Typography>
                    <Typography variant="textSm" color="grayscale.800">
                        £{transferAmount.toFixed(2)}
                    </Typography>
                </Box>
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                >
                    <Typography variant="textSm" color="grayscale.600">
                        Processing Fee
                    </Typography>
                    <Typography variant="textSm" color="grayscale.800">
                        £{processingFee}
                    </Typography>
                </Box>
                <Divider sx={{ my: 0.5 }} />
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                >
                    <Typography
                        variant="textSmMedium"
                        color="grayscale.800"
                        fontWeight={600}
                    >
                        Total Amount
                    </Typography>
                    <Typography
                        variant="textSmMedium"
                        color="grayscale.800"
                        fontWeight={600}
                    >
                        £{totalAmount.toFixed(2)}
                    </Typography>
                </Box>
            </Stack>
        </Box>
    );
};

