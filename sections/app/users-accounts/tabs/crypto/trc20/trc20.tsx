"use client";

import { Box, Typography } from "@mui/material";
import {
  Button,
  ChipStatus,
  CommonCard,
  CommonSearch,
  CustomSkeleton,
  CustomTable,
  CustomTableSkeleton,
  DropdownButton,
} from "@root/components";
import React from "react";
import EtherumChainFilter from "./trc20-filter/trc20-filter";
import { mapErc20RowToTransactionDetails, TRC20_CHAIN_DATA, TRC20_CHAIN_DROPDOWN_OPTIONS, TRC20_CHAIN_TABLE_COLUMNS } from "./trc20.data";
import UserTrc20 from "./use-trc20";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { FilterButtonIcon } from "@root/components";
import TransactionDetails from "../transaction-details-model/transaction-details";
import { CryptoWalletCardsSkeleton } from "../crypto-wallet-cards-skeleton";
import type { NetworkWalletDetails } from "../use-crypto";

export type Trc20Props = {
    walletDetails?: NetworkWalletDetails | null;
    isLoading?: boolean;
};

const Trc20 = (props: Trc20Props) => {
    const { walletDetails, isLoading = false } = props ?? {};
    const {
        isFilterDrawerOpen,
        handleMakePayment,
        handleOpenFilterDrawer,
        handleCloseFilterDrawer,
        isTransactionDetailsOpen,
        selectedTransactionRow,
        handleOpenTransactionDetails,
        handleCloseTransactionDetails,
    } = UserTrc20();

    const primaryAddress = walletDetails?.primaryAddress ?? "-";
    const usdtBalance = walletDetails?.usdtBalance ?? "0.00";
    const usdcBalance = walletDetails?.usdcBalance ?? "0.00";
    const isActive = walletDetails?.isActive ?? true;

    if (isLoading) {
        return (
            <>
                <CryptoWalletCardsSkeleton />
                <CommonCard customStyles={{ padding: "24px" }}>
                    <Box display="flex" justifyContent="space-between" mb="16px" flexWrap="wrap" gap="16px">
                        <CustomSkeleton variant="rounded" width={240} height={40} />
                        <Box display="flex" gap="16px">
                            <CustomSkeleton variant="rounded" width={100} height={40} />
                            <CustomSkeleton variant="rounded" width={90} height={40} />
                        </Box>
                    </Box>
                    <CustomTableSkeleton length={5} />
                </CommonCard>
                <EtherumChainFilter isDrawerOpen={isFilterDrawerOpen} onClose={handleCloseFilterDrawer} />
                <TransactionDetails open={isTransactionDetailsOpen} onClose={handleCloseTransactionDetails} onDownload={() => {}} transaction={null} />
            </>
        );
    }

    return (
        <>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: "24px",
                    mt: "24px",
                }}
            >
                <CommonCard customStyles={{ padding: "24px", flex: 1 }}>
                    <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        flexWrap="wrap"
                        gap="16px"
                        mb="24px"
                    >
                        <Box display="flex" alignItems="center" gap="12px">
                            <Typography variant="textLg" fontWeight="600" color="grayscale.800">
                                TRC20
                            </Typography>
                            <ChipStatus
                                label={isActive ? "Active" : "Inactive"}
                                type={isActive ? "success" : "default"}
                                variant="filled"
                                size="small"
                                shape="pill"
                            />
                        </Box>
                        <Button
                            variant="contained"
                            size="medium"
                            color="primary"
                            onClick={handleMakePayment}
                        >
                            Make a payment
                        </Button>
                    </Box>

                    <Box
                        sx={{
                            border: 1,
                            borderColor: "grayscale.200",
                            borderRadius: "12px",
                            padding: "16px",
                            backgroundColor: "grayscale.50",
                        }}
                    >
                        <Typography
                            variant="textSmMedium"
                            fontWeight="600"
                            color="grayscale.800"
                            mb="12px"
                        >
                            Wallet Details
                        </Typography>
                        <Box display="flex" flexDirection="column" gap="4px">
                            <Typography variant="textSm" color="grayscale.500">
                                Address
                            </Typography>
                            <Typography
                                variant="textSm"
                                color="grayscale.800"
                                sx={{ wordBreak: "break-all", fontFamily: "monospace" }}
                            >
                                {primaryAddress}
                            </Typography>
                        </Box>
                    </Box>
                </CommonCard>

                <CommonCard customStyles={{ padding: "24px", flex: 1 }}>
                    <Typography variant="xs" fontWeight="700" color="grayscale.950">
                        Current Balance
                    </Typography>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            gap: "16px",
                            mt: "16px",
                        }}
                    >
                        <Box
                            sx={{
                                flex: 1,
                                borderRadius: "18px",
                                padding: "24px",
                                backgroundColor: "success.50",
                                minWidth: 0,
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <Typography variant="textSm" color="grayscale.600" mb="4px">
                                USDT
                            </Typography>
                            <Typography variant="sm" fontWeight="700" color="grayscale.800">
                                {usdtBalance}
                            </Typography>
                        </Box>
                        <Box
                            sx={{
                                flex: 1,
                                borderRadius: "18px",
                                padding: "24px",
                                backgroundColor: "info.50",
                                minWidth: 0,
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <Typography variant="textSm" color="grayscale.600" mb="4px">
                                USDC
                            </Typography>
                            <Typography variant="sm" fontWeight="700" color="grayscale.800">
                                {usdcBalance}
                            </Typography>
                        </Box>
                    </Box>
                </CommonCard>




            </Box>
            <CommonCard customStyles={{ padding: '24px' }}>

                <Box display="flex" justifyContent="space-between" mb="16px" flexWrap="wrap" gap="16px">
                    <CommonSearch label="Search" />
                    <Box display="flex" gap="16px">
                        <DropdownButton
                            dropdownOptions={TRC20_CHAIN_DROPDOWN_OPTIONS}
                            btnVariant="outlined"
                            color="inherit"
                            endIcon={<KeyboardArrowDownIcon />}
                            dropdownName="Download"
                        />


                        <Button variant='outlined' size='medium' color='primary' startIcon={<FilterButtonIcon />} onClick={handleOpenFilterDrawer}>Filter</Button>
                    </Box>
                </Box>

                <CustomTable
                    columns={TRC20_CHAIN_TABLE_COLUMNS(handleOpenTransactionDetails)}
                    data={TRC20_CHAIN_DATA}
                    isLoading={false}
                    isError={false}
                    isSuccess={true}
                    isFetching={false}
                    isPagination={true}
                    // totalPages={totalPages}
                    // currentPage={currentPage}
                    // onPageChange={handlePageChange}
                    // onSortByChange={handleSortByChange}
                    // onRowClick={handleRowClick}
                    showSerialNo={true}
                    serialNoTitle="Sr"
                />
            </CommonCard>
            <EtherumChainFilter isDrawerOpen={isFilterDrawerOpen} onClose={handleCloseFilterDrawer} />

            <TransactionDetails
                open={isTransactionDetailsOpen}
                onClose={handleCloseTransactionDetails}
                onDownload={() => {
                    // TODO: integrate download (e.g. PDF/Excel) when API is ready
                }}
                transaction={
                    selectedTransactionRow
                        ? mapErc20RowToTransactionDetails(selectedTransactionRow)
                        : null
                }
            />
        </>
    );
};

export default Trc20;
