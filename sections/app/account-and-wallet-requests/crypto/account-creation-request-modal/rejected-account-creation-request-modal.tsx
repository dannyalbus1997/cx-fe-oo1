"use client";

import { Box, Divider, IconButton, useTheme } from "@mui/material";
import {
    CustomModal,
    BoxLayout,
    CustomTypography,
} from "@root/components";
import { IdCopyIcon } from "@root/components/icons";
import toast from "react-hot-toast";
import { CryptoInfoRow } from "../components/crypto-info-row";
import type { AllCryptoAccountsTableDataItem } from "../crypto.interface";
import { renderStatusChip } from "../crypto.data";

interface RejectedCryptoAccountCreationRequestModalProps {
    open: boolean;
    onClose: () => void;
    data: AllCryptoAccountsTableDataItem | null;
}

export const RejectedCryptoAccountCreationRequestModal = ({
    open,
    onClose,
    data,
}: RejectedCryptoAccountCreationRequestModalProps) => {
    const theme = useTheme();

    if (!data) return null;

    return (
        <CustomModal
            open={open}
            onClose={onClose}
            title="Wallet Request"
            hideFooter={true}
            maxWidth="sm"
        >
            <BoxLayout sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 2 }}>
                {/* Main Request Information Box */}
                <Box
                    sx={{
                        border: `1px solid ${theme.palette.neutral[200]}`,
                        borderRadius: "12px",
                        p: 2,
                    }}
                >
                    <Box display="flex" alignItems="flex-end" justifyContent="space-between" mb={1.5}>
                        <Box>
                            <CustomTypography variant="body2" color={theme.palette.grayscale[500]} sx={{ mb: 0.2 }}>
                                Request ID
                            </CustomTypography>
                            <Box display="flex" alignItems="center" gap={1}>
                                <CustomTypography variant="h5" fontWeight="700">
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
                                    sx={{ p: 0 }}
                                >
                                    <IdCopyIcon width="16" height="16" iconColor={theme.palette.grayscale[600]} />
                                </IconButton>
                            </Box>
                        </Box>
                        <Box sx={{ mb: 0.5 }}>
                            {renderStatusChip(data.cryptoStatus)}
                        </Box>
                    </Box>

                    <Divider sx={{ mb: 2, borderColor: theme.palette.neutral[200] }} />

                    <Box display="flex" flexDirection="column" gap={1.2}>
                        <CryptoInfoRow label="Client Name" value={data.clientName} />
                        <CryptoInfoRow label="Network" value={data.network} />
                        <CryptoInfoRow label="Request Submitted On" value={data.submittedOn || "-"} />
                        <CryptoInfoRow label="Notes/Reason" value={data.notes || "-"} />
                    </Box>
                    {/* Notes/Reason might also be data.rejectionReason if it's the external rejection reason, 
                        but usually Notes/Reason in the first box is the creator's note.
                        In the image, it's inside the first box as 'Notes/Reason'.
                    */}
                </Box>

                {/* Rejection Reason Box */}
                <Box
                    sx={{
                        border: `1px solid ${theme.palette.neutral[200]}`,
                        borderRadius: "12px",
                        p: 2,
                    }}
                >
                    <CustomTypography variant="body1" fontWeight="700" sx={{ mb: 2 }}>
                        Rejection Reason
                    </CustomTypography>

                    <Box sx={{ mt: 1 }}>
                        <CustomTypography variant="body2" color={theme.palette.grayscale[800]}>
                            {data.rejectionReason || "The request was not approved"}
                        </CustomTypography>
                    </Box>
                </Box>
            </BoxLayout>
        </CustomModal>
    );
};
