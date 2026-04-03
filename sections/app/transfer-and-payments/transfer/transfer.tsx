"use client";
import Image from "next/image";
import { Button } from "@mui/material";
import { GBP, EUR } from "@root/images";
import {
  BoxLayout,
  BasicCard,
  StackLayout,
  CustomLabel,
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
import useSenderAccountsDropdown from "@root/components/global-dropdowns/senders-accounts-dropdown/useSenderAccountsDropdown";
import { payoutStyles } from "../payout/payout.style";
import { PaymentSummary } from "../common/components/payment-summary";
import { PaymentOverviewModal } from "../common/modals/payment-overview-modal";
import { PaymentSuccessModal } from "../common/modals/payment-success-modal";
import { SelectedAccountCard } from "../common/components/selected-account-card";
import type { TransferProps } from "./transfer.interface";
import { useTransfer } from "./use-transfer";

const Transfer: React.FC<TransferProps> = ({ onBack }) => {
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
    processingFee,
    transferAmount,
    receiverAccount,
    handleFormSubmit,
    handleCloseModal,
    isTransferLoading,
    handleViewListing,
    isSuccessModalOpen,
    handleConfirmPayment,
    handleCloseSuccessModal,
  } = useTransfer(onBack);

  const { getFlagImage, getCurrencySymbol } = useSenderAccountsDropdown();

  return (
    <BoxLayout customStyles={payoutStyles?.mainContainer}>
      <BoxLayout customStyles={payoutStyles?.headerContainer}>
        <CustomTypography variant="xsMedium" color="primary.light">
          Transfer
        </CustomTypography>
        <CustomTypography variant="textMd" color="grayscale.500">
          Instantly move funds between your accounts.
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
                    From Account
                  </CustomTypography>
                </StackLayout>
                <BoxLayout customStyles={payoutStyles?.marginBottom}>
                  <CustomLabel label="Select Currency" />
                  <BoxLayout customStyles={payoutStyles?.currencySelectorContainer}>
                    <BoxLayout
                      onClick={() => setValue("currency", "GBP")}
                      customStyles={payoutStyles?.currencyOption(currency === "GBP")}
                    >
                      <Image
                        src={GBP}
                        alt="GBP"
                        width={24}
                        height={24}
                        style={payoutStyles?.imageStyle}
                      />
                      <CustomTypography
                        variant="textSmMedium"
                        color="grayscale.800"
                        customStyles={payoutStyles?.currencyLabel(currency === "GBP")}
                      >
                        GBP
                      </CustomTypography>
                    </BoxLayout>
                    <BoxLayout
                      onClick={() => setValue("currency", "EUR")}
                      customStyles={payoutStyles?.currencyOption(currency === "EUR")}
                    >
                      <Image
                        src={EUR}
                        alt="EUR"
                        width={24}
                        height={24}
                        style={payoutStyles?.imageStyle}
                      />
                      <CustomTypography
                        variant="textSmMedium"
                        color="grayscale.800"
                        sx={payoutStyles?.currencyLabel(currency === "EUR")}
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
                <BoxLayout customStyles={payoutStyles?.marginBottom}>
                  <CustomLabel label="Your Account" required />

                  {receiverAccount ? (
                    <SelectedAccountCard
                      account={receiverAccount}
                      onRemove={() => setValue("receiverAccount", null)}
                      getFlagImage={getFlagImage}
                      getCurrencySymbol={getCurrencySymbol}
                      accountType="receiver"
                    />
                  ) : (
                    <SingleSelectRecieversAccountDropdown
                      name="receiverAccount"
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
                label="Reference"
                required
                name="reference"
                placeholder="Enter reference"
                fullWidth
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
                Transfer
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
          currency={currency}
          transferAmount={transferAmount}
          processingFee={processingFee}
          totalAmount={totalAmount}
          paymentType="transfer"
          isTransferLoading={isTransferLoading}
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

export default Transfer;