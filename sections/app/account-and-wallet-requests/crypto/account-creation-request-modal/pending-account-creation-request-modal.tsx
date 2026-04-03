"use client";

import { Box, Divider, IconButton, useTheme, Button } from "@mui/material";
import {
    BoxLayout,
    CustomTypography,
    CustomModal,
} from "@root/components";
import { IdCopyIcon } from "@root/components/icons";
import toast from "react-hot-toast";
import { useState } from "react";
import type { AllCryptoAccountsTableDataItem } from "../crypto.interface";
import { renderStatusChip } from "../crypto.data";
import { CryptoInfoRow } from "../components/crypto-info-row";
import { RejectReasonModal } from "./reject-reason-modal";

interface PendingCryptoAccountCreationRequestModalProps {
    open: boolean;
    onClose: () => void;
    data: AllCryptoAccountsTableDataItem | null;
    onApprove: () => void;
    onReject: (reason: string) => void;
    isApproving?: boolean;
}

export const PendingCryptoAccountCreationRequestModal = ({
    open,
    onClose,
    data,
    onApprove,
    onReject,
    isApproving = false,
}: PendingCryptoAccountCreationRequestModalProps) => {
    const theme = useTheme();
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

    if (!data) return null;

    const handleRejectClick = () => {
        setIsRejectModalOpen(true);
    };

    const handleRejectConfirm = (reason: string) => {
        onReject(reason);
        setIsRejectModalOpen(false);
    };

    return (
        <>
            <CustomModal
                open={open}
                onClose={onClose}
                title="Wallet Request"
                maxWidth="sm"
                hideCancelBtn={true}
                hideAcceptBtn={true}
                dialogAction={
                    <Box display="flex" gap={2} width="100%" mt={2}>
                        <Button
                            fullWidth
                            variant="contained"
                            onClick={handleRejectClick}
                            disabled={isApproving}
                            sx={{
                                bgcolor: theme.palette.error.main,
                                color: theme.palette.common.white,
                                "&:hover": { bgcolor: theme.palette.error.dark },
                                textTransform: "none",
                                borderRadius: "8px",
                                py: 0.8
                            }}
                        >
                            Reject
                        </Button>
                        <Button
                            fullWidth
                            variant="contained"
                            onClick={onApprove}
                            disabled={isApproving}
                            sx={{
                                bgcolor: theme.palette.primary.main,
                                color: theme.palette.common.white,
                                "&:hover": { bgcolor: theme.palette.primary.dark },
                                textTransform: "none",
                                borderRadius: "8px",
                                py: 0.8
                            }}
                        >
                            {isApproving ? "Approving…" : "Approve & Generate Wallet"}
                        </Button>
                    </Box>
                }
            >
                <BoxLayout sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 3 }}>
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
                    </Box>
                </BoxLayout>
            </CustomModal>

            <RejectReasonModal
                open={isRejectModalOpen}
                onClose={() => setIsRejectModalOpen(false)}
                onSubmit={handleRejectConfirm}
            />
        </>
    );
};
