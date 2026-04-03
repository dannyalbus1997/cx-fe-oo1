"use client";
import { Button } from "@mui/material";
import {
    BoxLayout,
    BasicCard,
    StackLayout,
    FormProvider,
    RHFTextField,
    ItemGridLayout,
    CustomTypography,
    ContainerGridLayout,
    SingleSelectSendersAccountDropdown,
    SingleSelectRecieversAccountDropdown,
} from "@root/components";
import FromAccountIcon from "@root/assets/common/from-account-icon";
import ToAccountIcon from "@root/assets/common/to-account-icon";
import { payoutStyles } from "../payout/payout.style";
import { PaymentSummary } from "../common/components/payment-summary";
import { PaymentOverviewModal } from "../common/modals/payment-overview-modal";
import { PaymentSuccessModal } from "../common/modals/payment-success-modal";
import { SelectedAccountCard } from "../common/components/selected-account-card";
import { useCrypto } from "./use-crypto";
import type { CryptoProps } from "./crypto.interface";
import useSenderAccountsDropdown from "@root/components/global-dropdowns/senders-accounts-dropdown/useSenderAccountsDropdown";
import { paths } from "@root/path";

const Crypto: React.FC<CryptoProps> = ({ onBack }) => {
    const {
        router,
        amount,
        methods,
        setValue,
        formValues,
        handleBack,
        fromWallet,
        totalAmount,
        isModalOpen,
        handleSubmit,
        processingFee,
        transferAmount,
        handleFormSubmit,
        handleCloseModal,
        beneficiaryWallet,
        handleViewListing,
        isSuccessModalOpen,
        handleConfirmPayment,
        handleCloseSuccessModal,
        name,
    } = useCrypto(onBack);

    const { getFlagImage, getCurrencySymbol } = useSenderAccountsDropdown();

    return (
        <BoxLayout customStyles={payoutStyles?.mainContainer}>
            <BoxLayout customStyles={payoutStyles?.headerContainer}>
                <CustomTypography variant="xsMedium" color="primary.light">
                    Crypto Transfer
                </CustomTypography>
                <CustomTypography variant="textMd" color="grayscale.500">
                    Choose a wallet address mapped to the correct crypto network and asset.
                </CustomTypography>
            </BoxLayout>
            <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
                <ContainerGridLayout spacing={2}>
                    <ItemGridLayout xs={12} md={6}>
                        <StackLayout spacing={3}>
                            <BoxLayout customStyles={payoutStyles?.fromAccountSection}>
                                <StackLayout
                                    direction="row"
                                    spacing={1}
                                    alignItems="center"
                                    customStyles={payoutStyles?.sectionHeader}
                                >
                                    <FromAccountIcon />

                                    <CustomTypography variant="textMdMedium" color="primary.main">
                                        From Wallet
                                    </CustomTypography>
                                </StackLayout>
                                <BoxLayout customStyles={payoutStyles?.marginBottom}>
                                    {fromWallet ? (
                                        <SelectedAccountCard
                                            account={fromWallet}
                                            onRemove={() => setValue("fromWallet", null)}
                                            getFlagImage={getFlagImage}
                                            getCurrencySymbol={getCurrencySymbol}
                                            accountType="sender"
                                        />
                                    ) : (
                                        <SingleSelectSendersAccountDropdown
                                            name="fromWallet"
                                            label={fromWallet ? "Wallet" : "Select Wallet"}
                                            placeholder="Select your account"
                                            fullWidth
                                            size="small"
                                        />
                                    )}
                                </BoxLayout>
                            </BoxLayout>
                            <BoxLayout customStyles={payoutStyles?.toAccountSection}>
                                <StackLayout
                                    direction="row"
                                    spacing={1}
                                    alignItems="center"
                                    customStyles={payoutStyles?.sectionHeader}
                                >
                                    <ToAccountIcon />
                                    <CustomTypography variant="textMdMedium" color="primary.main">
                                        Transfer To
                                    </CustomTypography>
                                </StackLayout>
                                <BoxLayout customStyles={payoutStyles?.marginBottom}>
                                    {beneficiaryWallet ? (
                                        <SelectedAccountCard
                                            account={beneficiaryWallet}
                                            onRemove={() => setValue("beneficiaryWallet", null)}
                                            getFlagImage={getFlagImage}
                                            getCurrencySymbol={getCurrencySymbol}
                                            accountType="receiver"
                                        />
                                    ) : (
                                        <SingleSelectRecieversAccountDropdown
                                            name="receiverAccount"
                                            label="Beneficiary Wallet"
                                            placeholder="Select beneficiary wallet"
                                            fullWidth
                                            required
                                            size="small"
                                        />
                                    )}
                                </BoxLayout>
                                <Button
                                    variant="contained"
                                    onClick={() =>
                                        router?.push(
                                            name === "BeneficiaryCrypto"
                                                ? paths.beneficiary.addCrypto
                                                : paths.beneficiary.add
                                        )
                                    }
                                    sx={payoutStyles?.addBeneficiaryButton}
                                >
                                    Add New Beneficiary
                                </Button>
                            </BoxLayout>
                        </StackLayout>
                    </ItemGridLayout>

                    <ItemGridLayout xs={12} md={6}>
                        <BasicCard
                            customStyles={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 2,
                            }}
                        >
                            <RHFTextField
                                label="Amount"
                                name="amount"
                                placeholder="Enter amount"
                                fullWidth
                                required
                                size="small"
                            />

                            <RHFTextField
                                label="Description"
                                required
                                name="description"
                                placeholder="Enter description"
                                fullWidth
                                multiline
                                rows={4}
                                size="small"
                            />

                            <PaymentSummary
                                amount={amount}
                                processingFee={processingFee}
                                totalAmount={totalAmount}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                sx={payoutStyles.payNowButton}
                            >
                                Pay Now
                            </Button>
                        </BasicCard>
                    </ItemGridLayout>
                </ContainerGridLayout>
            </FormProvider>

            {isModalOpen && (
                <PaymentOverviewModal
                    open={isModalOpen}
                    onClose={handleCloseModal}
                    onConfirm={handleConfirmPayment}
                    formValues={formValues as any}
                    recurringPayment={false}
                    paymentFrequency={"Daily"}
                    transferAmount={transferAmount}
                    processingFee={processingFee}
                    totalAmount={totalAmount}
                    paymentType="transfer"
                />
            )}

            {isSuccessModalOpen && (
                <PaymentSuccessModal
                    open={isSuccessModalOpen}
                    onClose={handleCloseSuccessModal}
                    onViewListing={handleViewListing}
                    onMakeAnotherPayment={handleBack}
                    paymentType="transfer"
                />
            )}
        </BoxLayout>
    );
};

export default Crypto;