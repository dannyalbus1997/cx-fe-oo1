"use client";
import {
  CustomModal,
  CommonTextField,
  BoxLayout,
  StackLayout,
  CustomTypography,
  ContainerGridLayout,
  ItemGridLayout,
  CommonDivider,
} from "@root/components";
import type { PaymentOverviewModalProps, PaymentFrequency } from "./payment-overview-modal.interface";
import { usePaymentOverviewModal } from "./use-payment-overview-modal";
import { paymentOverviewModalStyles } from "./payment-overview-modal.styles";
import { PAYMENT_FREQUENCIES, PAYMENT_TYPES } from "@root/constants/strings";

const PaymentOverviewModal: React.FC<PaymentOverviewModalProps> = ({
  open,
  onClose,
  currency,
  onConfirm,
  formValues,
  totalAmount,
  paymentType,
  processingFee,
  transferAmount,
  paymentFrequency,
  recurringPayment,
  isTransferLoading,
}) => {
  const { formatDate, formatMonthYear, formatTime } = usePaymentOverviewModal();

  const transferMethod =
    "transferMethod" in formValues ? (formValues as any).transferMethod : null;
  const beneficiaryAccount =
    "beneficiaryAccount" in formValues
      ? (formValues as any).beneficiaryAccount
      : null;
  const receiverAccount =
    "receiverAccount" in formValues ? (formValues as any).receiverAccount : null;

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="PAYOUT OVERVIEW"
      acceptText={
        paymentType === PAYMENT_TYPES?.PAYOUT
          ? recurringPayment
            ? "Schedule Payment"
            : "Pay Now"
          : "Transfer"
      }
      rejectText="Cancel"
      onAccept={onConfirm}
      onReject={onClose}
      acceptButtonProps={{ sx: paymentOverviewModalStyles?.acceptButton }}
      maxWidth="sm"
      isLoading={isTransferLoading}
    >
      <BoxLayout>
        <BoxLayout customStyles={paymentOverviewModalStyles?.amountBanner}>
          <CustomTypography
            variant="h5"
            customStyles={paymentOverviewModalStyles?.amountBannerTypography}
          >
            {transferAmount?.toFixed(2)} {currency}
          </CustomTypography>
        </BoxLayout>

        {recurringPayment && (
          <BoxLayout customStyles={paymentOverviewModalStyles?.scheduleDetailsContainer}>
            <StackLayout spacing={2}>
              {"name" in formValues && (formValues as any)?.name && (
                <BoxLayout>
                  <CommonTextField
                    value={(formValues as any)?.name}
                    disabled
                    label="Schedule Name"
                    fullWidth
                    size="small"
                    sx={paymentOverviewModalStyles?.scheduleTextField}
                  />
                </BoxLayout>
              )}

              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <BoxLayout customStyles={paymentOverviewModalStyles?.paymentFrequencyContainer}>
                  <CustomTypography variant="textSmMedium" color="grayscale.600">
                    Payment Frequency
                  </CustomTypography>
                </BoxLayout>
                <BoxLayout customStyles={{ display: "flex", gap: 1 }}>
                  {(["Daily", "Weekly", "Monthly"] as PaymentFrequency[]).map((option) => {
                    const isSelected = paymentFrequency === option;
                    return (
                      <BoxLayout
                        key={option}
                        customStyles={paymentOverviewModalStyles?.paymentFrequencyOption(isSelected)}
                      >
                        {option}
                      </BoxLayout>
                    );
                  })}
                </BoxLayout>
              </BoxLayout>

              {paymentFrequency === PAYMENT_FREQUENCIES?.DAILY && (
                <ContainerGridLayout spacing={2}>
                  <ItemGridLayout xs={12} md={6}>
                    <CustomTypography
                      variant="textSmMedium"
                      color="grayscale.600"
                      customStyles={{ mb: 0.5 }}
                    >
                      Start Date
                    </CustomTypography>

                    <CustomTypography variant="textSm" color="grayscale.800">
                      {formatDate((formValues as any)?.startDate)}
                    </CustomTypography>
                  </ItemGridLayout>
                  <ItemGridLayout xs={12} md={6}>
                    <CustomTypography
                      variant="textSmMedium"
                      color="grayscale.600"
                      customStyles={{ mb: 0.5 }}
                    >
                      End Date
                    </CustomTypography>

                    <CustomTypography variant="textSm" color="grayscale.800">
                      {formatDate((formValues as any)?.endDate)}
                    </CustomTypography>
                  </ItemGridLayout>
                </ContainerGridLayout>
              )}

              {paymentFrequency === PAYMENT_FREQUENCIES?.WEEKLY && (
                <ContainerGridLayout spacing={2}>
                  <ItemGridLayout xs={12} md={4}>
                    <CustomTypography
                      variant="textSmMedium"
                      color="grayscale.600"
                      customStyles={{ mb: 0.5 }}
                    >
                      Start Date
                    </CustomTypography>

                    <CustomTypography variant="textSm" color="grayscale.800">
                      {formatDate((formValues as any)?.startDate)}
                    </CustomTypography>
                  </ItemGridLayout>
                  <ItemGridLayout xs={12} md={4}>
                    <CustomTypography
                      variant="textSmMedium"
                      color="grayscale.600"
                      customStyles={{ mb: 0.5 }}
                    >
                      End Date
                    </CustomTypography>

                    <CustomTypography variant="textSm" color="grayscale.800">
                      {formatDate((formValues as any)?.endDate)}
                    </CustomTypography>
                  </ItemGridLayout>
                  {(formValues as any)?.transferDays &&
                    Array.isArray((formValues as any)?.transferDays) &&
                    (formValues as any)?.transferDays?.length > 0 && (
                      <ItemGridLayout xs={12} md={4}>
                        <CustomTypography
                          variant="textSmMedium"
                          color="grayscale.600"
                          customStyles={{ mb: 0.5 }}
                        >
                          Select Days
                        </CustomTypography>

                        <CustomTypography variant="textSm" color="grayscale.800">
                          {(() => {
                            const days = (formValues as any)?.transferDays as any[];
                            return (
                              days.map((day: any) => day?.label).filter(Boolean).join(", ") || "-"
                            );
                          })()}
                        </CustomTypography>
                      </ItemGridLayout>
                    )}
                </ContainerGridLayout>
              )}

              {paymentFrequency === PAYMENT_FREQUENCIES?.MONTHLY && (
                <ContainerGridLayout spacing={2}>
                  <ItemGridLayout xs={12} md={4}>
                    <CustomTypography
                      variant="textSmMedium"
                      color="grayscale.600"
                      customStyles={{ mb: 0.5 }}
                    >
                      Start Month
                    </CustomTypography>

                    <CustomTypography variant="textSm" color="grayscale.800">
                      {formatMonthYear((formValues as any)?.startMonth)}
                    </CustomTypography>
                  </ItemGridLayout>
                  <ItemGridLayout xs={12} md={4}>
                    <CustomTypography
                      variant="textSmMedium"
                      color="grayscale.600"
                      customStyles={{ mb: 0.5 }}
                    >
                      End Month
                    </CustomTypography>

                    <CustomTypography variant="textSm" color="grayscale.800">
                      {formatMonthYear((formValues as any)?.endMonth)}
                    </CustomTypography>
                  </ItemGridLayout>
                  {(formValues as any)?.transactionDate && (
                    <ItemGridLayout xs={12} md={4}>
                      <CustomTypography
                        variant="textSmMedium"
                        color="grayscale.600"
                        customStyles={{ mb: 0.5 }}
                      >
                        Transaction Date
                      </CustomTypography>

                      <CustomTypography variant="textSm" color="grayscale.800">
                        {formatDate((formValues as any)?.transactionDate)}
                      </CustomTypography>
                    </ItemGridLayout>
                  )}
                </ContainerGridLayout>
              )}

              {(formValues as any)?.transferTime && (
                <BoxLayout>
                  <CustomTypography
                    variant="textSmMedium"
                    color="grayscale.600"
                    customStyles={{ mb: 0.5 }}
                  >
                    Time
                  </CustomTypography>

                  <CustomTypography variant="textSm" color="grayscale.800">
                    {formatTime((formValues as any)?.transferTime)}
                  </CustomTypography>
                </BoxLayout>
              )}
            </StackLayout>
          </BoxLayout>
        )}

        <BoxLayout customStyles={paymentOverviewModalStyles?.paymentSummaryContainer}>
          <CustomTypography variant="textSmMedium" color="grayscale.700">
            Payment Summary
          </CustomTypography>
          <BoxLayout
            customStyles={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: 1,
            }}
          >
            <CustomTypography variant="textSm" color="grayscale.600">
              Transfer Amount
            </CustomTypography>
            <CustomTypography variant="textSm" color="grayscale.800">
              £{transferAmount.toFixed(2)}
            </CustomTypography>
          </BoxLayout>
          <BoxLayout
            customStyles={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <CustomTypography variant="textSm" color="grayscale.600">
              Processing Fee
            </CustomTypography>
            <CustomTypography variant="textSm" color="grayscale.800">
              £{processingFee}
            </CustomTypography>
          </BoxLayout>
          <CommonDivider customStyles={paymentOverviewModalStyles?.divider} />
          <BoxLayout
            customStyles={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <CustomTypography variant="textSmMedium" color="grayscale.800" fontWeight={600}>
              Total Amount
            </CustomTypography>
            <CustomTypography variant="textSmMedium" color="grayscale.800" fontWeight={600}>
              £{totalAmount.toFixed(2)}
            </CustomTypography>
          </BoxLayout>
        </BoxLayout>

        <BoxLayout customStyles={paymentOverviewModalStyles?.accountSectionContainer}>
          <CustomTypography
            variant="textSmMedium"
            color="grayscale.600"
            customStyles={paymentOverviewModalStyles?.accountSectionTitle}
          >
            From
          </CustomTypography>
          <StackLayout spacing={1}>
            {"fromAccount" in formValues && (formValues as any)?.fromAccount && (
              <>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    Account
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = (formValues as any)?.fromAccount as any;
                      return account?.bankAccountNumber || "---";
                    })()}
                  </CustomTypography>
                </BoxLayout>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    IBAN
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = (formValues as any)?.fromAccount as any;
                      return account?.internalAccountId || "---";
                    })()}
                  </CustomTypography>
                </BoxLayout>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    BIC
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = (formValues as any)?.fromAccount as any;
                      return account?.bic || "---";
                    })()}
                  </CustomTypography>
                </BoxLayout>
              </>
            )}
          </StackLayout>
        </BoxLayout>

        <BoxLayout customStyles={paymentOverviewModalStyles?.accountSectionContainer}>
          <CustomTypography
            variant="textSmMedium"
            color="grayscale.600"
            customStyles={paymentOverviewModalStyles?.accountSectionTitle}
          >
            To
          </CustomTypography>
          <StackLayout spacing={1}>
            {beneficiaryAccount && (
              <>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    Name
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = beneficiaryAccount as any;
                      return account?.name || "-";
                    })()}
                  </CustomTypography>
                </BoxLayout>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    Account
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = beneficiaryAccount as any;
                      return account?.accountNumber || "-";
                    })()}
                  </CustomTypography>
                </BoxLayout>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    IBAN
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = beneficiaryAccount as any;
                      return account?.iban || "-";
                    })()}
                  </CustomTypography>
                </BoxLayout>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    BIC
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = beneficiaryAccount as any;
                      return account?.bic || "-";
                    })()}
                  </CustomTypography>
                </BoxLayout>
              </>
            )}

            {receiverAccount && (
              <>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    Account
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = receiverAccount as any;
                      return account?.internalAccountId || account?.bankAccountNumber || "---";
                    })()}
                  </CustomTypography>
                </BoxLayout>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    IBAN
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = receiverAccount as any;
                      return account?.internalAccountId || "---";
                    })()}
                  </CustomTypography>
                </BoxLayout>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CustomTypography variant="textSm" color="grayscale.600">
                    BIC
                  </CustomTypography>
                  <CustomTypography variant="textSm" color="grayscale.800">
                    {(() => {
                      const account = receiverAccount as any;
                      return account?.bic || "---";
                    })()}
                  </CustomTypography>
                </BoxLayout>
              </>
            )}

            {transferMethod && (
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <CustomTypography variant="textSm" color="grayscale.600">
                  Transfer Method
                </CustomTypography>
                <CustomTypography variant="textSm" color="grayscale.800">
                  {(() => {
                    const method = transferMethod as any;
                    return method?.label || "-";
                  })()}
                </CustomTypography>
              </BoxLayout>
            )}

            {(formValues as any)?.reference && (
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <CustomTypography variant="textSm" color="grayscale.600">
                  Reference
                </CustomTypography>
                <CustomTypography variant="textSm" color="grayscale.800">
                  {(formValues as any)?.reference}
                </CustomTypography>
              </BoxLayout>
            )}
          </StackLayout>
        </BoxLayout>
      </BoxLayout>
    </CustomModal>
  );
};

export default PaymentOverviewModal;


