"use client";

import { Box } from "@mui/material";
import {
    CustomDrawer,
    FormProvider,
    RHFTextField,
    RhfDatePicker,
    SearchableSelect,
} from "@root/components";
import React from "react";
import { useForm } from "react-hook-form";
import ReplayIcon from "@mui/icons-material/Replay";
import type { CryptoBeneficiaryFilterFormValues, CryptoBeneficiaryFilterProps } from "./crypto-beneficiary-filter.interface";
import { CURRENCY_OPTIONS, NETWORK_OPTIONS } from "./crypto-beneficiary-filter.data";

const DEFAULT_VALUES: CryptoBeneficiaryFilterFormValues = {
    beneficiaryName: "",
    coin: null,
    network: null,
    createdAt: null,
};

const CryptoBeneficiaryFilter = (props: CryptoBeneficiaryFilterProps) => {
    const { isDrawerOpen, onClose, onApply, onReset } = props;

    const methods = useForm<CryptoBeneficiaryFilterFormValues>({
        defaultValues: DEFAULT_VALUES,
    });

    const { handleSubmit, reset } = methods;

    const handleApplyFilters = handleSubmit((values) => {
        onApply(values);
        onClose();
    });

    const handleResetFilters = () => {
        reset(DEFAULT_VALUES);
        onReset();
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
            footerResetIcon={<ReplayIcon sx={{ color: "#000000" }} />}
        >
            <FormProvider methods={methods}>
                <Box>
                    <Box mb="16px">
                        <RHFTextField
                            name="beneficiaryName"
                            label="Beneficiary Name"
                            placeholder="Search by beneficiary name"
                        />
                    </Box>
                    <Box mb="16px">
                        <SearchableSelect
                            name="coin"
                            label="Coin"
                            placeholder="Select Coin"
                            options={CURRENCY_OPTIONS}
                            getOptionLabel={(option) => option?.label ?? ""}
                        />
                    </Box>
                    <Box mb="16px">
                        <SearchableSelect
                            name="network"
                            label="Network"
                            placeholder="Select Network"
                            options={NETWORK_OPTIONS}
                            getOptionLabel={(option) => option?.label ?? ""}
                        />
                    </Box>
                    <Box mb="16px">
                        <RhfDatePicker
                            name="createdAt"
                            label="Date Created"
                            fullWidth
                        />
                    </Box>
                </Box>
            </FormProvider>
        </CustomDrawer>
    );
};

export default CryptoBeneficiaryFilter;
