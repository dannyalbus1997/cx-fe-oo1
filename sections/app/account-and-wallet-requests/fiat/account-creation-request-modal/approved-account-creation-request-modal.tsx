import React from "react";
import { Box, Divider, IconButton, useTheme } from "@mui/material";
import {
    BoxLayout,
    CustomTypography,
    CustomModal,
} from "@root/components";
import { IdCopyIcon } from "@root/components/icons";
import toast from "react-hot-toast";
import type { AllFiatAccountsTableDataItem } from "../fiat.interface";
import { renderStatusChip } from "../fiat.data";
import { FiatInfoRow } from "../components/fiat-info-row";

interface ApprovedAccountCreationRequestModalProps {
    open: boolean;
    onClose: () => void;
    data: AllFiatAccountsTableDataItem | null;
}

export const ApprovedAccountCreationRequestModal = ({
    open,
    onClose,
    data,
}: ApprovedAccountCreationRequestModalProps) => {
    const theme = useTheme();

    if (!data) return null;

    return (
        <CustomModal
            open={open}
            onClose={onClose}
            title="Account Creation Request"
            hideFooter={true}
            maxWidth="sm"
        >
            <BoxLayout sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Box
                    sx={{
                        border: `1px solid ${theme.palette.neutral[200]}`,
                        borderRadius: "12px",
                        p: 2,
                    }}
                >
                    <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                        <Box>
                            <CustomTypography variant="body2" color={theme.palette.grayscale[400]} mb={0.5}>
                                Request ID
                            </CustomTypography>
                            <Box display="flex" alignItems="center" gap={1}>
                                <CustomTypography variant="body1" fontWeight="700">
                                    {data.requestId}
                                </CustomTypography>
                                <IconButton
                                    onClick={() => {
                                        if (data.requestId) {
                                            navigator.clipboard.writeText(data.requestId);
                                            toast.success("Copied to clipboard");
                                        }
                                    }}
                                    size="small"
                                    sx={{ p: 0.5 }}
                                >
                                    <IdCopyIcon width="20" height="20" iconColor={theme.palette.grayscale[600]} />
                                </IconButton>
                            </Box>
                        </Box>
                        <Box>
                            {renderStatusChip(data.accountStatus)}
                        </Box>
                    </Box>
                    <Divider sx={{ my: 1 }} />
                    <Box display="flex" flexDirection="column" gap={1}>
                        <FiatInfoRow label="Client Name" value={data.clientName} />
                        <FiatInfoRow label="Currency" value={data.currency} />
                        <FiatInfoRow label="Request Submitted On" value={data.submittedOn || "-"} />
                        {data.notes && (
                            <FiatInfoRow label="Notes/Reason" value={data.notes} />
                        )}
                    </Box>
                </Box>

                {data.accountDetails && (
                    <Box
                        sx={{
                            border: `1px solid ${theme.palette.neutral[200]}`,
                            borderRadius: "12px",
                            p: 2,
                        }}
                    >
                        <CustomTypography variant="body1" fontWeight="700" mb={2}>
                            Account details
                        </CustomTypography>

                        <Box display="flex" flexDirection="column" gap={0.5} sx={{ mt: 1 }}>
                            <FiatInfoRow label="Account Number" value={data.accountDetails.accountNumber} />
                            <FiatInfoRow label="Iban" value={data.accountDetails.iban} />
                            <FiatInfoRow label="SWIFT/BIC" value={data.accountDetails.swiftBic} />
                            <FiatInfoRow label="Sort Code" value={data.accountDetails.sortCode} />
                            <FiatInfoRow label="Service Provider" value={data.accountDetails.serviceProvider} />
                        </Box>
                    </Box>
                )}
            </BoxLayout>
        </CustomModal>
    );
};
