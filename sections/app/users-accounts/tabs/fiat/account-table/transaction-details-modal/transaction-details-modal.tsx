"use client";
import React from "react";
import InfoIcon from "@mui/icons-material/Info";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { BoxLayout, CustomModal, CustomTypography, CustomSkeleton } from "@root/components";
import { transactionDetailsModalStyles } from "./transaction-details-modal.style";
import type { TransactionDetailsModalProps } from "./transaction-details-modal.interface";
import { useTransactionDetailsModal } from "./use-transaction-details.-modal";

const DetailRow: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <BoxLayout customStyles={transactionDetailsModalStyles.detailRow}>
    <CustomTypography
      variant="textSm"
      customStyles={{ color: "grayscale.600" }}
    >
      {label}
    </CustomTypography>
    <CustomTypography
      variant="textSm"
      customStyles={{ color: "grayscale.800" }}
    >
      {value}
    </CustomTypography>
  </BoxLayout>
);

const TransactionDetailsModal: React.FC<TransactionDetailsModalProps> = ({
  open,
  onClose,
  onDownload,
  transaction,
  isLoading,
}) => {
  const {
    transactionData,
    isReceived,
    statusColor,
    showImportantMessage,
    bic,
    iban,
    accountNumber,
    beneficiaryName,
    senderName,
    amountWithCurrency,
  } = useTransactionDetailsModal(transaction);

  const LoadingSkeleton = () => (
    <BoxLayout>
      <BoxLayout
        customStyles={transactionDetailsModalStyles.transactionSummaryBox(true)}
      >
        <BoxLayout display="flex" alignItems="center" gap={2}>
          <CustomSkeleton
            variant="circular"
            width={36}
            height={36}
            customStyles={{ flexShrink: 0 }}
          />
          <BoxLayout customStyles={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <CustomSkeleton width="150px" height={20} />
            <CustomSkeleton width="100px" height={16} />
          </BoxLayout>
        </BoxLayout>
        <CustomSkeleton width="80px" height={28} />
      </BoxLayout>

      <BoxLayout customStyles={transactionDetailsModalStyles.transactionInfoBox}>
        <BoxLayout mb={1.5}>
          <CustomSkeleton width="100%" height={20} />
        </BoxLayout>
        <BoxLayout mb={1.5}>
          <CustomSkeleton width="100%" height={20} />
        </BoxLayout>
        <BoxLayout>
          <CustomSkeleton width="100%" height={20} />
        </BoxLayout>
      </BoxLayout>

      <BoxLayout customStyles={transactionDetailsModalStyles.detailsSection(false)}>
        <CustomSkeleton width="120px" height={20} customStyles={{ mb: 1.5 }} />
        <BoxLayout mb={1}>
          <CustomSkeleton width="100%" height={20} />
        </BoxLayout>
        <BoxLayout mb={1}>
          <CustomSkeleton width="100%" height={20} />
        </BoxLayout>
        <BoxLayout mb={1}>
          <CustomSkeleton width="100%" height={20} />
        </BoxLayout>
        <BoxLayout>
          <CustomSkeleton width="100%" height={20} />
        </BoxLayout>
      </BoxLayout>
    </BoxLayout>
  );

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      maxWidth="sm"
      title="Transaction Details"
      acceptText="Download"
      rejectText="Close"
      onAccept={onDownload}
      onReject={onClose}
      acceptButtonProps={{
        color: "primary",
        sx: transactionDetailsModalStyles.acceptButton,
      }}
    >
      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        <BoxLayout>
          <BoxLayout
            customStyles={transactionDetailsModalStyles.transactionSummaryBox(
              isReceived
            )}
          >
            <BoxLayout display="flex" alignItems="center" gap={2}>
              <BoxLayout
                customStyles={transactionDetailsModalStyles.iconContainer(
                  isReceived
                )}
              >
                <ArrowDownwardIcon
                  sx={transactionDetailsModalStyles.arrowIcon(isReceived)}
                />
              </BoxLayout>
              <BoxLayout
                customStyles={{ display: "flex", flexDirection: "column" }}
              >
                <CustomTypography variant="textSmBold">
                  {isReceived
                    ? `Received from ${senderName}`
                    : `Transferred to ${beneficiaryName}`}
                </CustomTypography>
                <CustomTypography variant="textSm">{bic}</CustomTypography>
              </BoxLayout>
            </BoxLayout>
            <BoxLayout>
              <CustomTypography
                variant="textLgBold"
                color={isReceived ? "success.main" : "error.main"}
              >
                {amountWithCurrency}
              </CustomTypography>
            </BoxLayout>
          </BoxLayout>

          <BoxLayout
            customStyles={transactionDetailsModalStyles.transactionInfoBox}
          >
            <DetailRow
              label="Transaction ID"
              value={transactionData?.transactionId || "-"}
            />
            <DetailRow
              label="Reference"
              value={transactionData?.reference || "-"}
            />
            <BoxLayout customStyles={transactionDetailsModalStyles.statusRow}>
              <CustomTypography
                variant="body2"
                customStyles={transactionDetailsModalStyles.statusLabel}
              >
                Status
              </CustomTypography>
              <CustomTypography
                variant="body2"
                customStyles={transactionDetailsModalStyles.statusValue(
                  statusColor
                )}
              >
                {transactionData?.status || "-"}
              </CustomTypography>
            </BoxLayout>
          </BoxLayout>

          <BoxLayout
            customStyles={transactionDetailsModalStyles.detailsSection(
              showImportantMessage
            )}
          >
            <CustomTypography
              variant="textSmBold"
              customStyles={transactionDetailsModalStyles.detailsTitle}
            >
              {isReceived ? "Sender Details" : "Beneficiary Details"}
            </CustomTypography>
            <DetailRow
              label={isReceived ? "Account Title" : "Name"}
              value={isReceived ? senderName : beneficiaryName}
            />
            {accountNumber && accountNumber !== "-" && (
              <DetailRow
                label="Account"
                value={accountNumber}
              />
            )}
            {iban && iban !== "-" && (
              <DetailRow label="IBAN" value={iban} />
            )}
            {bic && bic !== "-" && (
              <DetailRow label="BIC" value={bic} />
            )}
          </BoxLayout>
          {showImportantMessage && (
            <BoxLayout
              customStyles={transactionDetailsModalStyles.importantMessageBox}
            >
              <InfoIcon sx={transactionDetailsModalStyles.infoIcon} />
              <BoxLayout
                customStyles={
                  transactionDetailsModalStyles.importantMessageContent
                }
              >
                <CustomTypography variant="textMdBold">
                  Important
                </CustomTypography>
                <CustomTypography
                  variant="textSm"
                  customStyles={{ color: "grayscale.700" }}
                >
                  Your transfer is on hold. Kindly Upload required document by
                  clicking on the following link:{" "}
                  <CustomTypography
                    component="span"
                    variant="textSmBold"
                    customStyles={transactionDetailsModalStyles.uploadLink}
                    onClick={() => {

                    }}
                  >
                    Upload
                  </CustomTypography>
                </CustomTypography>
              </BoxLayout>
            </BoxLayout>
          )}
        </BoxLayout>
      )}
    </CustomModal>
  );
};

export default TransactionDetailsModal;
