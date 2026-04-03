"use client";

import CallMadeIcon from "@mui/icons-material/CallMade";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { BoxLayout, CustomModal, CustomTypography, CustomSkeleton } from "@root/components";
import { transactionDetailsStyles } from "./transaction-details.style";
import { getTransactionStatusColor } from "./transaction-details.data";
import type { TransactionDetailsPropsI } from "./transaction-details.interface";

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <BoxLayout customStyles={transactionDetailsStyles.detailRow}>
    <CustomTypography variant="textSm" customStyles={{ color: "grayscale.600" }}>
      {label}
    </CustomTypography>
    <CustomTypography variant="textSm" customStyles={{ color: "grayscale.800" }}>
      {value}
    </CustomTypography>
  </BoxLayout>
);

const formatAmountWithCurrency = (amount: string, currency: string): string => {
  const hasSymbol = /^[€$£]/.test(currency) || currency.length <= 2;
  return hasSymbol ? `${currency}${amount}` : `${amount} ${currency}`;
};

const TransactionDetails = (props: TransactionDetailsPropsI) => {
  const { open, onClose, onDownload, transaction, isLoading = false } = props;
  const t = transaction;
  const isReceived = t?.transactionDirection === "Received";
  const statusColor = getTransactionStatusColor(t?.status);

  const LoadingSkeleton = () => (
    <BoxLayout>
      <BoxLayout
        customStyles={transactionDetailsStyles.transactionSummaryBox(false)}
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
      <BoxLayout customStyles={transactionDetailsStyles.transactionInfoBox}>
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
      <BoxLayout customStyles={transactionDetailsStyles.detailsSection}>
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
        sx: transactionDetailsStyles.acceptButton,
      }}
    >
      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        <BoxLayout>
          <BoxLayout
            customStyles={transactionDetailsStyles.transactionSummaryBox(
              isReceived
            )}
          >
            <BoxLayout display="flex" alignItems="center" gap={2}>
              <BoxLayout
                customStyles={transactionDetailsStyles.iconContainer(isReceived)}
              >
                {isReceived ? (
                  <ArrowDownwardIcon
                    sx={transactionDetailsStyles.arrowIcon(isReceived)}
                  />
                ) : (
                  <CallMadeIcon
                    sx={{ color: "white", fontSize: 24 }}
                  />
                )}
              </BoxLayout>
              <BoxLayout customStyles={{ display: "flex", flexDirection: "column" }}>
                <CustomTypography variant="textSmBold">
                  {isReceived
                    ? `Received from ${t?.counterpartyName ?? "-"}`
                    : `Transferred to ${t?.counterpartyName ?? "-"}`}
                </CustomTypography>
                <CustomTypography variant="textSm">
                  {t?.walletAddress ?? "-"}
                </CustomTypography>
              </BoxLayout>
            </BoxLayout>
            <BoxLayout>
              <CustomTypography
                variant="textLgBold"
                color={isReceived ? "success.main" : "error.main"}
              >
                {t
                  ? formatAmountWithCurrency(t.amount, t.currency)
                  : "-"}
              </CustomTypography>
            </BoxLayout>
          </BoxLayout>

          <BoxLayout customStyles={transactionDetailsStyles.transactionInfoBox}>
            <DetailRow
              label="Transaction ID"
              value={t?.transactionId ?? "-"}
            />
            <DetailRow
              label="Description/Reference"
              value={t?.descriptionReference ?? "-"}
            />
            <BoxLayout customStyles={transactionDetailsStyles.statusRow}>
              <CustomTypography
                variant="body2"
                customStyles={transactionDetailsStyles.statusLabel}
              >
                Status
              </CustomTypography>
              <CustomTypography
                variant="body2"
                customStyles={transactionDetailsStyles.statusValue(statusColor)}
              >
                {t?.status ?? "-"}
              </CustomTypography>
            </BoxLayout>
          </BoxLayout>

          <BoxLayout customStyles={transactionDetailsStyles.detailsSection}>     
            <CustomTypography
              variant="textSmBold"
              customStyles={transactionDetailsStyles.detailsTitle}
            >
              {isReceived ? "Sender Details" : "Beneficiary Details"}
            </CustomTypography>
            {!isReceived && (
              <DetailRow label="Name" value={t?.counterpartyName ?? "-"} />
            )}
            <DetailRow label="Wallet Network" value={t?.walletNetwork ?? "-"} />
            <DetailRow label="Coin" value={t?.coin ?? "-"} />
            <DetailRow
              label="Wallet Address"
              value={t?.beneficiaryWalletAddress ?? t?.walletAddress ?? "-"}
            />
          </BoxLayout>
        </BoxLayout>
      )}
    </CustomModal>
  );
};

export default TransactionDetails;
