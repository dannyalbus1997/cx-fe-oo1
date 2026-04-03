"use client";
import Image from "next/image";
import { Button } from "@mui/material";
import { GBP, EUR } from "@root/images";
import { useRouter } from "next/navigation";
import {
    BasicCard,
    BoxLayout,
    StackLayout,
    CustomLabel,
    FormProvider,
    RHFTextField,
    ItemGridLayout,
    SearchableSelect,
    CustomTypography,
    ContainerGridLayout,
    SingleSelectBeneficiariesDropdown,
    SingleSelectSendersAccountDropdown,
} from "@root/components";
import { paths } from "@root/path";
import { usePayout } from "./use-payout";
import { payoutStyles } from "./payout.style";
import { PURPOSE_OPTIONS } from "./payout.data";
import type { PayoutProps } from "./payout.interface";
import { RecurringPayment } from "./recurring-payment";
import ToAccountIcon from "@root/assets/common/to-account-icon";
import FromAccountIcon from "@root/assets/common/from-account-icon";
import { PaymentSummary } from "../common/components/payment-summary";
import { PaymentSuccessModal } from "../common/modals/payment-success-modal";
import { PaymentOverviewModal } from "../common/modals/payment-overview-modal";
import { SelectedAccountCard } from "../common/components/selected-account-card";
import { PaymentMethodDropdown } from "@root/components/global-dropdowns/payment-method-dropdown";
import useSenderAccountsDropdown from "@root/components/global-dropdowns/senders-accounts-dropdown/useSenderAccountsDropdown";

const Payout: React.FC<PayoutProps> = ({ onBack }) => {
    const router = useRouter();
    const {
        amount,
        methods,
        currency,
        setValue,
        formValues,
        handleBack,
        isModalOpen,
        totalAmount,
        fromAccount,
        handleSubmit,
        isSubmitting,
        processingFee,
        transferAmount,
        recurringPayment,
        handleFormSubmit,
        paymentFrequency,
        handleCloseModal,
        handleViewListing,
        beneficiaryAccount,
        isSuccessModalOpen,
        handleConfirmPayment,
        handleCloseSuccessModal,
    } = usePayout(onBack);
    const { getFlagImage, getCurrencySymbol } = useSenderAccountsDropdown();

    return (
        <BoxLayout customStyles={payoutStyles?.mainContainer}>
            <BoxLayout customStyles={payoutStyles?.headerContainer}>
                <CustomTypography variant="xsMedium" color="primary.light">
                    Payout
                </CustomTypography>
                <CustomTypography variant="textMd" color="grayscale.500">
                    Send funds to an external bank account.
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
                                    customStyles={payoutStyles.sectionHeader}
                                >
                                    <FromAccountIcon />

                                    <CustomTypography variant="textMdMedium" color="primary.main">
                                        From Account
                                    </CustomTypography>
                                </StackLayout>
                                <BoxLayout customStyles={payoutStyles?.marginBottom}>
                                    <CustomLabel label="Select Currency" />
                                    <BoxLayout
                                        customStyles={payoutStyles.currencySelectorContainer}
                                    >
                                        <BoxLayout
                                            onClick={() => setValue("currency", "GBP")}
                                            customStyles={payoutStyles.currencyOption(
                                                currency === "GBP"
                                            )}
                                        >
                                            <Image
                                                src={GBP}
                                                alt="GBP"
                                                width={24}
                                                height={24}
                                                style={payoutStyles.imageStyle}
                                            />
                                            <CustomTypography
                                                variant="textSmMedium"
                                                color="grayscale.800"
                                                customStyles={payoutStyles.currencyLabel(
                                                    currency === "GBP"
                                                )}
                                            >
                                                GBP
                                            </CustomTypography>
                                        </BoxLayout>
                                        <BoxLayout
                                            onClick={() => setValue("currency", "EUR")}
                                            customStyles={payoutStyles.currencyOption(
                                                currency === "EUR"
                                            )}
                                        >
                                            <Image
                                                src={EUR}
                                                alt="EUR"
                                                width={24}
                                                height={24}
                                                style={payoutStyles.imageStyle}
                                            />
                                            <CustomTypography
                                                variant="textSmMedium"
                                                color="grayscale.800"
                                                sx={payoutStyles.currencyLabel(currency === "EUR")}
                                            >
                                                EUR
                                            </CustomTypography>
                                        </BoxLayout>
                                    </BoxLayout>
                                </BoxLayout>
                                <BoxLayout customStyles={payoutStyles?.marginBottom}>
                                    <CustomLabel
                                        label={fromAccount ? "Account" : "Select Account"}
                                        required
                                    />
                                    {fromAccount ? (
                                        <SelectedAccountCard
                                            account={fromAccount}
                                            onRemove={() => setValue("fromAccount", null)}
                                            getFlagImage={getFlagImage}
                                            getCurrencySymbol={getCurrencySymbol}
                                            accountType="sender"
                                        />
                                    ) : (
                                        <SingleSelectSendersAccountDropdown
                                            name="fromAccount"
                                            label=""
                                            placeholder="Select Account"
                                            fullWidth
                                            size="small"
                                            externalParams={{
                                                currencyCode: currency,
                                            }}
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
                                        To Account
                                    </CustomTypography>
                                </StackLayout>
                                <BoxLayout
                                    customStyles={payoutStyles?.marginBottom}
                                >
                                    <CustomLabel
                                        label={
                                            "Beneficiary Account"
                                        }
                                        required
                                    />
                                    {beneficiaryAccount ? (
                                        <SelectedAccountCard
                                            account={beneficiaryAccount}
                                            onRemove={() => setValue("beneficiaryAccount", null)}
                                            getFlagImage={getFlagImage}
                                            getCurrencySymbol={getCurrencySymbol}
                                            accountType="beneficiary"
                                        />
                                    ) : (
                                        <SingleSelectBeneficiariesDropdown
                                            name="beneficiaryAccount"
                                            label=""
                                            placeholder="Select Account"
                                            fullWidth
                                            size="small"
                                            externalParams={{
                                                currencyCode: currency,
                                            }}
                                        />
                                    )}
                                </BoxLayout>

                                <Button
                                    variant="contained"
                                    onClick={() => router?.push(paths?.beneficiary?.add)}
                                    sx={payoutStyles?.addBeneficiaryButton}
                                >
                                    Add New Beneficiary
                                </Button>
                            </BoxLayout>
                        </StackLayout>
                    </ItemGridLayout>
                    <ItemGridLayout xs={12} md={6}>
                        <BasicCard customStyles={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 2,
                        }}>
                            <RHFTextField
                                label="Amount"
                                name="amount"
                                placeholder="Enter amount"
                                fullWidth
                                required
                                size="small"
                            />
                            <BoxLayout>
                                <PaymentMethodDropdown
                                    name="transferMethod"
                                    label="Transfer Method"
                                    placeholder="Select payment type"
                                    fullWidth
                                    size="small"
                                    required
                                    externalParams={{
                                        serviceProviderName: fromAccount?.serviceProvider?.name,
                                        currencyCode: currency,
                                    }}
                                />
                            </BoxLayout>
                            <BoxLayout>
                                <SearchableSelect
                                    name="purpose"
                                    label="Purpose"
                                    options={PURPOSE_OPTIONS}
                                    placeholder="Select purpose"
                                    getOptionLabel={(option: any) => option?.label || ""}
                                    fullWidth
                                    size="small"
                                    required
                                />
                            </BoxLayout>
                            <RHFTextField
                                label="Reference"
                                required
                                name="reference"
                                placeholder="Enter reference"
                                fullWidth
                                size="small"
                            />
                            <PaymentSummary amount={amount} processingFee={processingFee} totalAmount={totalAmount} />
                            <RecurringPayment
                                recurringPayment={recurringPayment}
                                paymentFrequency={paymentFrequency ?? "Daily"}
                                setValue={setValue as any}
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                sx={payoutStyles.payNowButton}
                            >
                                {recurringPayment ? "Schedule Payment" : "Pay Now"}
                            </Button>
                        </BasicCard>
                    </ItemGridLayout>
                </ContainerGridLayout>
            </FormProvider>

            {isModalOpen && <PaymentOverviewModal
                open={isModalOpen}
                onClose={handleCloseModal}
                onConfirm={handleConfirmPayment}
                formValues={formValues}
                recurringPayment={recurringPayment}
                paymentFrequency={paymentFrequency ?? "Daily"}
                currency={currency}
                transferAmount={transferAmount}
                processingFee={processingFee}
                totalAmount={totalAmount}
                paymentType="payout"
                // isPayoutLoading={isPayoutLoading}
                isTransferLoading={isSubmitting}
            />}
            {isSuccessModalOpen && <PaymentSuccessModal
                open={isSuccessModalOpen}
                onClose={handleCloseSuccessModal}
                isScheduled={recurringPayment}
                onViewListing={handleViewListing}
                onMakeAnotherPayment={handleBack}
                paymentType="payout"
            />}
        </BoxLayout>
    );
};

export default Payout;
