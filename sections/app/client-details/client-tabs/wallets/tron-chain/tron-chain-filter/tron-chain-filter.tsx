import ReplayIcon from '@mui/icons-material/Replay';
import { Box, Grid2 } from '@mui/material';
import { CustomDrawer, FormProvider, RhfDatePicker, SearchableSelect } from '@root/components';
import React from 'react';
import { useForm } from 'react-hook-form';
import { CURRENCY_OPTIONS, WALLET_NETWORK_OPTIONS } from './tron-chain-filter.data';
import type{ TronChainFilterFormValues, TronChainFilterProps } from './tron-chain-filter.interface';




const TronChainFilter = (props: TronChainFilterProps) => {
    const { isDrawerOpen, onClose } = props;


 const methods = useForm<TronChainFilterFormValues>({
        defaultValues: {
            walletNetwork: null,
            currency: null,
            createdDate: null,
            completedDate: null,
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
            title="Tron Chain Filters"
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
                <ReplayIcon sx={{color:"#000000"}}/>
            }
        >
             <FormProvider methods={methods}>
                <Box>
                    <Box mb="16px">
                        <SearchableSelect
                            name="walletNetwork"
                            label="Wallet Network"
                            placeholder="Select Network"
                            options={WALLET_NETWORK_OPTIONS}
                            getOptionLabel={(option) => option?.label ?? ""}
                        />
                    </Box>
                    <Box mb="16px">
                        <SearchableSelect
                            name="currency"
                            label="Currency"
                            placeholder="Select Currency"
                            options={CURRENCY_OPTIONS}
                            getOptionLabel={(option) => option?.label ?? ""}
                        />
                    </Box>
                    <Grid2 container spacing={1}>
                        <Grid2 size={{ xs: 12, md: 6 }}>
                            <Box mb="16px">
                                <RhfDatePicker
                                    name="createdDate"
                                    label="Created Date"
                                    fullWidth
                                />
                            </Box>
                        </Grid2>

                        <Grid2 size={{ xs: 12, md: 6 }}>
                            <Box mb="16px">
                                <RhfDatePicker
                                    name="completedDate"
                                    label="Completed Date"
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

export default TronChainFilter;
