"use client";
import { Alert } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import {
    BoxLayout,
    CustomModal,
    FormProvider,
    RHFTextField,
} from "@root/components";
import { SingleSelectCurrenciesDropdown, SingleSelectCountriesDropdown } from "@root/components/global-dropdowns";
import useRequestAccountModal from "./use-request-account-modal";
import type { RequestAccountModalPropsI } from "../fiat-cards.interface";

const RequestAccountModal: React.FC<RequestAccountModalPropsI> = ({
    open,
    onClose,
    isLoading = false,
}) => {
    const { methods, handleSubmit, selectedCurrency, isRequestingNewAccount } = useRequestAccountModal({ onClose });

    const isEURSelected = (selectedCurrency as any)?.code === "EUR";

    return (
        <CustomModal
            open={open}
            onClose={onClose}
            title="Request New Fiat Account"
            acceptText="Submit Request"
            rejectText="Cancel"
            onAccept={methods.handleSubmit(handleSubmit)}
            onReject={onClose}
            isLoading={isLoading || isRequestingNewAccount}
            isSubmitButton
            maxWidth="sm"
            acceptButtonProps={{ color: "primary" }}
        >
            <FormProvider methods={methods} onSubmit={methods.handleSubmit(handleSubmit)}>
                <BoxLayout
                    customStyles={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2.5,
                    }}
                >
                    <SingleSelectCurrenciesDropdown
                        name="currencyCode"
                        label="Currency"
                        placeholder="Select Currency"
                        required
                        size="small"
                    />

                    {isEURSelected && (
                        <SingleSelectCountriesDropdown
                            name="country"
                            label="Country"
                            placeholder="Select Country"
                            required
                            size="small"
                        />
                    )}

                    <RHFTextField
                        name="notes"
                        label="Notes/Reason"
                        placeholder="Enter message"
                        multiline
                        rows={4}
                        fullWidth
                    />

                    <Alert
                        icon={<InfoIcon />}
                        severity="info"
                        sx={{
                            backgroundColor: "info.200",
                            border: "1px solid",
                            borderColor: "info.main",
                            color: "text.primary",
                            "& .MuiAlert-icon": {
                                color: "info.main",
                            },
                        }}
                    >
                        Your request will be reviewed by an administrator.
                    </Alert>
                </BoxLayout>
            </FormProvider>
        </CustomModal>
    );
};

export default RequestAccountModal;

