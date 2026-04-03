"use client";

import React from "react";
import { Box, Stack, Grid2 } from "@mui/material";
import { CustomSkeleton } from "@root/components";
import { accountCardStyles, paymentSummaryBoxStyles } from "./styles";

export const ViewPayoutSkeleton: React.FC = () => {
    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 1.5, sm: 2 } }}>
            <Grid2 container spacing={{ xs: 1.5, sm: 2 }}>
                <Grid2 size={{ xs: 12, sm: 12, md: 6 }}>
                    <Box>
                        <CustomSkeleton width={100} height={18} customStyles={{ mb: 1 }} />
                        <Box sx={accountCardStyles}>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <CustomSkeleton variant="circular" width={32} height={32} />
                                <Box sx={{ flex: 1 }}>
                                    <CustomSkeleton width="70%" height={18} />
                                    <CustomSkeleton width="50%" height={14} customStyles={{ mt: 0.5 }} />
                                </Box>
                            </Stack>
                        </Box>
                    </Box>
                </Grid2>
                <Grid2 size={{ xs: 12, sm: 12, md: 6 }}>
                    <Box>
                        <CustomSkeleton width={140} height={18} customStyles={{ mb: 1 }} />
                        <Box sx={accountCardStyles}>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <CustomSkeleton variant="circular" width={32} height={32} />
                                <Box sx={{ flex: 1 }}>
                                    <CustomSkeleton width="60%" height={18} />
                                    <CustomSkeleton width="45%" height={14} customStyles={{ mt: 0.5 }} />
                                </Box>
                            </Stack>
                        </Box>
                    </Box>
                </Grid2>
            </Grid2>

            <Stack spacing={{ xs: 1.5, sm: 2 }}>
                <Box>
                    <CustomSkeleton width={60} height={18} customStyles={{ mb: 1 }} />
                    <CustomSkeleton width="100%" height={40} variant="rounded" />
                </Box>
                <Box>
                    <CustomSkeleton width={120} height={18} customStyles={{ mb: 1 }} />
                    <CustomSkeleton width="100%" height={40} variant="rounded" />
                </Box>
                <Box>
                    <CustomSkeleton width={80} height={18} customStyles={{ mb: 1 }} />
                    <CustomSkeleton width="100%" height={40} variant="rounded" />
                </Box>
            </Stack>

            <Box sx={paymentSummaryBoxStyles}>
                <CustomSkeleton width={140} height={18} customStyles={{ mb: 1.5 }} />
                <Stack spacing={1}>
                    <Box display="flex" justifyContent="space-between">
                        <CustomSkeleton width={120} height={18} />
                        <CustomSkeleton width={80} height={18} />
                    </Box>
                    <Box display="flex" justifyContent="space-between">
                        <CustomSkeleton width={110} height={18} />
                        <CustomSkeleton width={40} height={18} />
                    </Box>
                    <Box display="flex" justifyContent="space-between" sx={{ mt: 0.5 }}>
                        <CustomSkeleton width={100} height={20} />
                        <CustomSkeleton width={90} height={20} />
                    </Box>
                </Stack>
            </Box>

            <Box
                border="1px solid"
                borderColor="grayscale.300"
                borderRadius="16px"
                p={{ xs: 1.5, sm: 2 }}
            >
                <Box sx={{ mb: 2 }}>
                    <CustomSkeleton width={110} height={18} customStyles={{ mb: 1 }} />
                    <CustomSkeleton width="100%" height={40} variant="rounded" />
                </Box>
                <Box sx={{ mb: 2 }}>
                    <CustomSkeleton width={140} height={18} customStyles={{ mb: 1 }} />
                    <Stack direction="row" spacing={1}>
                        <CustomSkeleton width={60} height={36} variant="rounded" />
                        <CustomSkeleton width={70} height={36} variant="rounded" />
                        <CustomSkeleton width={80} height={36} variant="rounded" />
                    </Stack>
                </Box>
                <Grid2 container spacing={{ xs: 1.5, sm: 2 }}>
                    <Grid2 size={{ xs: 12, sm: 6 }}>
                        <CustomSkeleton width={100} height={18} customStyles={{ mb: 1 }} />
                        <CustomSkeleton width="100%" height={40} variant="rounded" />
                    </Grid2>
                    <Grid2 size={{ xs: 12, sm: 6 }}>
                        <CustomSkeleton width={90} height={18} customStyles={{ mb: 1 }} />
                        <CustomSkeleton width="100%" height={40} variant="rounded" />
                    </Grid2>
                    <Grid2 size={{ xs: 12, sm: 6 }}>
                        <CustomSkeleton width={120} height={18} customStyles={{ mb: 1 }} />
                        <CustomSkeleton width="100%" height={40} variant="rounded" />
                    </Grid2>
                    <Grid2 size={{ xs: 12, sm: 6 }}>
                        <CustomSkeleton width={50} height={18} customStyles={{ mb: 1 }} />
                        <CustomSkeleton width="100%" height={40} variant="rounded" />
                    </Grid2>
                </Grid2>
            </Box>
        </Box>
    );
};

