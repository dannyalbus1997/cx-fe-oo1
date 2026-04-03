"use client";

import React from "react";
import {
  Box,
  Stack,
  Grid2,
  Typography,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import {
  CommonCard,
  CommonTextField,
  Button,
  CustomSkeleton,
  ChipStatus,
} from "@root/components";
import Image from "next/image";
import { COMPLIANCE_STATUS_OPTIONS, isComplianceOptionDisabled } from "./data";
import { useTransactionDetailsLeftColumn } from "./use-transaction-details-left-column";
import DetailRow from "./detail-row";

import {
  commonCardStyles,
  sectionCardSx,
  sectionCardWithMarginTopSx,
  stackMtSx,
  detailsTitleSx,
  paymentMethodRootSx,
  transferTypeBlockSx,
  verticalDividerSx,
  debitBadgeWrapperSx,
  debitBadgeSx,
  currencyBlockSx,
  actionsSectionWrapperSx,
  actionsDividerSx,
  complianceStatusHeaderBoxSx,
  complianceStatusTitleSx,
  complianceStatusButtonsBoxSx,
  getComplianceStatusButtonSx,
  officialCommentSectionSx,
  sectionLabelSx,
  textFieldRootSx,
  textFieldDisabledSx,
  checkboxSx,
  executeButtonWrapperSx,
  executeButtonSx,
  rejectedCommentLabelSx,
  completedStatusHeaderSx,
  completedStatusTitleSx,
  completedCommentLabelSx,
  detailRowSx,
} from "./transaction-details-left-column.styles";

interface TransactionDetailsLeftColumnProps {
  transactionData: any;
  transactionId?: string;
  isTransactionLoading?: boolean;
}

function VerticalDivider() {
  return <Box sx={verticalDividerSx} />;
}

const TransactionDetailsLeftColumn: React.FC<
  TransactionDetailsLeftColumnProps
> = ({ transactionData, transactionId, isTransactionLoading = false }) => {
  const {
    sender,
    receiver,
    transaction,
    transactionStatus,
    setComplianceStatus,
    sendEmail,
    setSendEmail,
    comment,
    setComment,
    clientComment,
    setClientComment,
    commentError,
    setCommentError,
    clientCommentError,
    setClientCommentError,
    effectiveActiveStatus,
    isKytUnderReview,
    isRejectedOrFailed,
    isCompletedOrProcessing,
    currencyIcon,
    currencyLabel,
    handleExecuteClick,
    isExecuting,
  } = useTransactionDetailsLeftColumn({ transactionData, transactionId });

  let completedCommentPlaceholder: string | undefined = "-";

  if (isCompletedOrProcessing) {
    if (transactionStatus === "PENDING_SP") {
      completedCommentPlaceholder =
        transactionData?.data?.compliance_comments
          ?.onHold?.officialComment ?? "-";
    } else if (transactionStatus === "COMPLETED") {
      completedCommentPlaceholder =
        transactionData?.data?.compliance_comments
          ?.approve?.officialComment ?? "-";
    }
  }

  return (
    <Grid2 size={{ xxs: 12, md: 6 }}>
      <CommonCard customStyles={commonCardStyles}>
        <Typography variant="xlBold" color="primary.main" sx={detailsTitleSx}>
          Details
        </Typography>

        {/* Account Credited */}
        <Box sx={sectionCardWithMarginTopSx}>
          <Typography variant="textLgMedium" color="grayscale.800">
            Sender Details
          </Typography>
          <Stack spacing={2} sx={stackMtSx}>
            <DetailRow
              label="Customer"
              value={sender?.name}
              isLoading={isTransactionLoading}
            />
          </Stack>
        </Box>

        {/* Beneficiary Details */}
        <Box sx={sectionCardSx}>
          <Typography variant="textMdMedium" color="grayscale.800">
            Beneficiary Details
          </Typography>
          <Stack spacing={2} sx={stackMtSx}>
            <DetailRow
              label="Name"
              value={receiver?.name}
              isLoading={isTransactionLoading}
            />
            <DetailRow
              label="Account Number"
              value={receiver?.accountNbr}
              isLoading={isTransactionLoading}
              skeletonWidth={160}
            />
            <DetailRow
              label="Sort Code"
              value={receiver?.sortCode}
              isLoading={isTransactionLoading}
              skeletonWidth={100}
            />
            <DetailRow
              label="IBAN"
              value={receiver?.iban}
              isLoading={isTransactionLoading}
            />
            <DetailRow
              label="BIC"
              value={receiver?.bic}
              isLoading={isTransactionLoading}
            />
          </Stack>
        </Box>

        {/* Purpose of the Payment */}
        <Box sx={sectionCardSx}>
          <Typography variant="textMdMedium" color="grayscale.800">
            Purpose of Payment
          </Typography>
          <Stack spacing={2} sx={stackMtSx}>
            <Box sx={detailRowSx}>
              <Typography variant="textXs" color="grayscale.400">
               {transaction?.description || "-"}
              </Typography>
              {isTransactionLoading ? (
                <CustomSkeleton width={140} height={20} />
              ) : (
                <Typography variant="textSmMedium" color="grayscale.600">
                  {transaction?.purpose || "-"}
                </Typography>
              )}
            </Box>
          </Stack>
        </Box>

        {/* Payment Method */}
        <Box sx={paymentMethodRootSx}>
          <Box sx={transferTypeBlockSx}>
            {isTransactionLoading ? (
              <CustomSkeleton width={120} height={20} />
            ) : (
              <>
                <Typography variant="textLgMedium" color="grayscale.500">
                  Transfer Type
                </Typography>
                <Typography variant="textSmMedium" color="grayscale.900">
                  {transaction?.transferMethod || "-"}
                </Typography>
              </>
            )}
          </Box>

          <VerticalDivider />

          <Box sx={debitBadgeWrapperSx}>
            {isTransactionLoading ? (
              <CustomSkeleton width={60} height={24} />
            ) : (
              <Box sx={debitBadgeSx}>
                <Typography variant="textSmMedium" sx={{ color: "error.600" }}>
                  {transaction?.entryType || "-"}
                </Typography>
              </Box>
            )}
          </Box>

          <VerticalDivider />

          <Box sx={currencyBlockSx}>
            {isTransactionLoading ? (
              <CustomSkeleton width={100} height={20} />
            ) : (
              <>
                <Image
                  src={currencyIcon.src}
                  alt={currencyLabel}
                  width={20}
                  height={20}
                  style={{ borderRadius: "4px", objectFit: "cover" }}
                />
                <Typography variant="textMd" color="grayscale.800">
                  {`${transaction?.currency} ${transaction?.amount}` || "-"}
                </Typography>
              </>
            )}
          </Box>
        </Box>
      </CommonCard>

      {/* Actions Section */}
      {isKytUnderReview && (
        <Box sx={actionsSectionWrapperSx}>
          <CommonCard customStyles={commonCardStyles}>
            <Typography
              variant="textLgMedium"
              color="grayscale.800"
              sx={{ mb: 1.5 }}
            >
              Actions
            </Typography>
            <Box sx={actionsDividerSx} />

            <Box sx={officialCommentSectionSx}>
              <Box sx={complianceStatusHeaderBoxSx}>
                <Typography color="grayscale.800" sx={complianceStatusTitleSx}>
                  Compliance Status
                </Typography>
              </Box>
              <Box sx={complianceStatusButtonsBoxSx}>
                {COMPLIANCE_STATUS_OPTIONS.map((status) => {
                  const isDisabled = isComplianceOptionDisabled(
                    status,
                    transactionStatus,
                  );
                  const isActive = effectiveActiveStatus === status;
                  return (
                    <Button
                      key={status}
                      variant="text"
                      disabled={isDisabled}
                      onClick={() => setComplianceStatus(status)}
                      sx={getComplianceStatusButtonSx(isActive)}
                      size="small"
                    >
                      {status}
                    </Button>
                  );
                })}
              </Box>
            </Box>

            <Box sx={officialCommentSectionSx}>
              <Typography
                variant="textMdMedium"
                color="grayscale.800"
                sx={sectionLabelSx}
              >
                Official Comment
              </Typography>
              <CommonTextField
                name="comment"
                value={comment}
                onChangeHandler={(value) => {
                  setComment(value as string);
                  if (commentError) {
                    setCommentError(null);
                  }
                }}
                placeholder="Write your comment here.."
                multiline
                rows={4}
                fullWidth
                sx={textFieldRootSx}
                error={Boolean(commentError)}
                errorMessage={commentError || ""}
              />
            </Box>

            <Box sx={{ mb: sendEmail ? 3 : 0 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={sendEmail}
                    onChange={() => setSendEmail(true)}
                    sx={checkboxSx}
                  />
                }
                label={
                  <Typography variant="textMd" color="grayscale.800">
                    Send Comments Email to Client
                  </Typography>
                }
              />
            </Box>

            {sendEmail && (
              <Box sx={officialCommentSectionSx}>
                <Typography
                  variant="textMdMedium"
                  color="grayscale.800"
                  sx={sectionLabelSx}
                >
                  Comment for Client
                </Typography>
                <CommonTextField
                  name="clientComment"
                  value={clientComment}
                  onChangeHandler={(value) => {
                    setClientComment(value as string);
                    if (clientCommentError) {
                      setClientCommentError(null);
                    }
                  }}
                  placeholder="Write your comment here.."
                  multiline
                  rows={4}
                  fullWidth
                  sx={textFieldRootSx}
                  error={Boolean(clientCommentError)}
                  errorMessage={clientCommentError || ""}
                />
              </Box>
            )}

            <Box sx={executeButtonWrapperSx}>
              <Button
                variant="contained"
                disabled={!transactionId || isExecuting}
                sx={executeButtonSx}
                size="medium"
                onClick={handleExecuteClick}
              >
                Execute
              </Button>
            </Box>
          </CommonCard>
        </Box>
      )}

      {isRejectedOrFailed && (
        <Box sx={actionsSectionWrapperSx}>
          <CommonCard customStyles={commonCardStyles}>
            <Box sx={completedStatusHeaderSx}>
              <Typography color="grayscale.800" sx={complianceStatusTitleSx}>
                Compliance Status
              </Typography>
              <ChipStatus
                label="Declined"
                type="error"
                size="small"
              />
            </Box>
            <Typography
              variant="textMdMedium"
              color="grayscale.800"
              sx={rejectedCommentLabelSx}
            >
              Comment
            </Typography>
            <CommonTextField
              name="declinedComment"
              disabled
              placeholder={isRejectedOrFailed ? transactionData?.data?.compliance_comments?.decline?.officialComment : "-"}
              multiline
              rows={4}
              fullWidth
              sx={textFieldDisabledSx}
            />
          </CommonCard>
        </Box>
      )}

      {isCompletedOrProcessing && (
        <Box sx={actionsSectionWrapperSx}>
          <CommonCard customStyles={commonCardStyles}>
            <Box sx={completedStatusHeaderSx}>
              <Typography
                variant="textLgMedium"
                color="grayscale.800"
                sx={completedStatusTitleSx}
              >
                Compliance Status
              </Typography>
              <ChipStatus
                label="Compliance Approved"
                type="success"
                size="small"
              />
            </Box>
            <Typography
              variant="textMdMedium"
              color="grayscale.800"
              sx={completedCommentLabelSx}
            >
              Comment
            </Typography>
            <CommonTextField
              name="completeComment"
              disabled
              placeholder={completedCommentPlaceholder}
              multiline
              rows={4}
              fullWidth
              sx={textFieldDisabledSx}
            />
          </CommonCard>
        </Box>
      )}
    </Grid2>
  );
};

export default TransactionDetailsLeftColumn;
