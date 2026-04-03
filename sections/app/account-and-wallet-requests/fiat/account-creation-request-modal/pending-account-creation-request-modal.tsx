import { useState } from "react";
import { Box, IconButton, useTheme, Button, Divider } from "@mui/material";
import {
    BoxLayout,
    CustomTypography,
    CustomModal,
} from "@root/components";
import { IdCopyIcon } from "@root/components/icons";
import toast from "react-hot-toast";
import RejectReasonModal from "./reject-reason-modal";
import type { AllFiatAccountsTableDataItem } from "../fiat.interface";
import { renderStatusChip } from "../fiat.data";
import { FiatInfoRow } from "../components/fiat-info-row";

interface PendingAccountCreationRequestModalProps {
    open: boolean;
    onClose: () => void;
    data: AllFiatAccountsTableDataItem;
    onApprove: () => void;
    onReject: (reason: string) => void;
    isApproving?: boolean;
}

export const PendingAccountCreationRequestModal = ({
    open,
    onClose,
    data,
    onApprove,
    onReject,
    isApproving = false,
}: PendingAccountCreationRequestModalProps) => {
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
                title="Account Creation Request"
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
                            {isApproving ? "Approving…" : "Approve & Create Account"}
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
                        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                            <Box>
                                <CustomTypography variant="body2" color={theme.palette.grayscale[600]} mb={0.5}>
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
