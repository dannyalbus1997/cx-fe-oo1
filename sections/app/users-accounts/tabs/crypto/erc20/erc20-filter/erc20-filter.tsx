"use client";

import { Box, Grid2 } from "@mui/material";
import {
    CustomDrawer,
    FormProvider,
    RhfDatePicker,
    SearchableSelect,
} from "@root/components";
import React from "react";
import { useForm } from "react-hook-form";
import ReplayIcon from '@mui/icons-material/Replay';
import type { EthereumChainFilterFormValues, EtherumChainFilterProps } from "./erc20-filter.interface";
import {  STATUS_OPTIONS, TRANSACTION_DIRECTION_OPTIONS } from "./erc20-filter.data";


const EtherumChainFilter = (props: EtherumChainFilterProps) => {
    const { isDrawerOpen, onClose } = props;
    const methods = useForm<EthereumChainFilterFormValues>({
        defaultValues: {
            status: null,
            transactionDirection: null,
            createdDate: null,
        },
    });

    const { handleSubmit, reset } = methods;

    const handleApplyFilters = handleSubmit(() => {
        // TODO: integrate with API / parent state
        onClose();
    });

    const handleResetFilters = () => {
        reset();
    };

    return (
        <CustomDrawer
            title="Filters"
            isDrawerOpen={isDrawerOpen}
            onClose={onClose}
            okText="Apply Filters"
            cancelText="Cancel"
            submitHandler={handleApplyFilters}
            cancelBtnHandler={onClose}
            isCancel
            isOk
            footer
            isFooterSection
            showResetIcon
            onFooterActionSubmit={handleResetFilters}
            footerResetIcon={
                <ReplayIcon sx={{ color: "#000000" }} />
            }
        >
            <FormProvider methods={methods}>
                <Box>
                    <Box mb="16px">
                        <SearchableSelect
                            name="status"
                            label="Status"
                            placeholder="Select Status"
                            options={STATUS_OPTIONS}
                            getOptionLabel={(option) => option?.label ?? ""}
                        />
                    </Box>
                    <Box mb="16px">
                        <SearchableSelect
                            name="currency"
                            label="Transaction Direction"
                            placeholder="Select Transaction Direction"
                            options={TRANSACTION_DIRECTION_OPTIONS}
                            getOptionLabel={(option) => option?.label ?? ""}
                        />
                    </Box>
                    <Grid2 container spacing={1}>
                        <Grid2 size={{ xs: 12 }}>
                            <Box mb="16px">
                                <RhfDatePicker
                                    name="createdDate"
                                    label="Created Date"
                                    fullWidth
                                />
                            </Box>
                        </Grid2>

                       
                    </Grid2>
                </Box>
            </FormProvider>
        </CustomDrawer>
    );
};

export default EtherumChainFilter;
