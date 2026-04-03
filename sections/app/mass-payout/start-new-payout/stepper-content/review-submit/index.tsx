"use client";

import { Avatar } from "@mui/material";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import TimerIcon from "@mui/icons-material/Timer";
import BoltIcon from "@mui/icons-material/Bolt";
import CheckCircleOutlinedIcon from "@root/components/icons/CheckCircleOutlined";
import {
  BoxLayout,
  StackLayout,
  CustomTypography,
} from "@root/components";
import { useReviewSubmit } from "./use-review-submit";
import { reviewSubmitStyles as styles } from "./review-submit.styles";

export function ReviewSubmit() {
  const {
    accountInfo,
    paymentMethodLabel,
    paymentType,
    isScheduled,
    scheduledSummary,
    beneficiariesList,
    beneficiariesCount,
    paymentSummary,
  } = useReviewSubmit();

  return (
    <BoxLayout customStyles={styles?.root}>
      <StackLayout
        direction="column"
        customStyles={styles?.contentWrapper}
        useFlexGap
        spacing={0}
      >
        <BoxLayout customStyles={styles?.headerSection}>
          <CustomTypography
            variant="textLgBold"
            color="grayscale.800"
            customStyles={styles?.title}
          >
            Review & Confirm
          </CustomTypography>
          <CustomTypography customStyles={styles?.subtitle}>
            Please review the details before confirming
          </CustomTypography>
        </BoxLayout>

        {/* Bank Account Card with Scheduled Date - original single card layout */}
        <BoxLayout customStyles={styles?.bankAccountCard}>
          <StackLayout
            direction="row"
            alignItems="center"
            customStyles={{ ...styles?.bankAccountSection, gap: "12px" }}
            useFlexGap
            spacing={0}
          >
            <Avatar sx={styles?.avatarDefault}>
              <AccountBalanceIcon sx={styles?.iconInAvatar} />
            </Avatar>
            <BoxLayout>
              <CustomTypography
                variant="textSm"
                color="tertiary.900"
                customStyles={styles?.textSm}
              >
                {accountInfo.accountLabel || "—"} ({accountInfo.currency})
              </CustomTypography>
              <CustomTypography
                variant="textMdMedium"
                color="grayscale.800"
                customStyles={styles?.textMdBlock}
              >
                {accountInfo.accountNumber ? `${accountInfo.accountNumber} - ${paymentMethodLabel}` : "—"}
              </CustomTypography>
            </BoxLayout>
          </StackLayout>

          <BoxLayout customStyles={styles?.divider} />

          <StackLayout
            direction="row"
            alignItems="center"
            customStyles={{ ...styles?.bankAccountSection, gap: "12px" }}
            useFlexGap
            spacing={0}
          >
            <Avatar
              sx={
                paymentType === "instantly"
                  ? styles?.avatarInstantly
                  : styles?.avatarScheduled
              }
            >
              {paymentType === "instantly" ? (
                <BoltIcon sx={styles?.iconSuccess} />
              ) : (
                <TimerIcon sx={styles?.iconInAvatar} />
              )}
            </Avatar>
            <BoxLayout>
              <CustomTypography
                variant="textSm"
                color={
                  paymentType === "instantly" ? "success.700" : "tertiary.900"
                }
                customStyles={styles?.textSm}
              >
                {paymentType === "instantly" ? "Instantly" : "Scheduled"}
              </CustomTypography>
              {isScheduled && scheduledSummary && (
                <CustomTypography
                  variant="textXs"
                  color="grayscale.400"
                  customStyles={styles?.textXs}
                >
                  {scheduledSummary}
                </CustomTypography>
              )}
            </BoxLayout>
          </StackLayout>
        </BoxLayout>

        {/* Beneficiaries List */}
        <BoxLayout customStyles={styles?.beneficiariesCard}>
          <BoxLayout customStyles={styles?.beneficiariesHeader}>
            <CustomTypography
              variant="textMdMedium"
              color="grayscale.800"
              customStyles={styles?.textMd}
            >
              Beneficiaries ({beneficiariesCount})
            </CustomTypography>
          </BoxLayout>

          <BoxLayout>
            {beneficiariesList.length > 0 ? (
              beneficiariesList.map((beneficiary, index, array) => (
                <BoxLayout key={beneficiary.id || index}>
                  <BoxLayout customStyles={styles?.beneficiaryRow}>
                    <BoxLayout customStyles={styles?.beneficiaryRowContent}>
                      <CustomTypography
                        variant="textMdMedium"
                        color="grayscale.700"
                        customStyles={styles?.textMd}
                      >
                        {beneficiary.name}{" "}
                      </CustomTypography>
                      <CustomTypography
                        variant="textSm"
                        color="grayscale.500"
                        customStyles={{ ...styles?.textSm, display: "block" }}
                      >
                        {beneficiary.accountNumber !== "—"
                          ? beneficiary.accountNumber
                          : beneficiary.bankName}
                      </CustomTypography>
                    </BoxLayout>
                    <CustomTypography
                      variant="textMdMedium"
                      color="grayscale.500"
                      customStyles={styles?.beneficiaryAmount}
                    >
                      {beneficiary.amount}
                    </CustomTypography>
                  </BoxLayout>
                  {index < array.length - 1 && (
                    <BoxLayout customStyles={styles?.listDivider} />
                  )}
                </BoxLayout>
              ))
            ) : (
              <BoxLayout customStyles={styles?.beneficiaryRow}>
                <CustomTypography variant="textSm" color="grayscale.500">
                  No beneficiaries found
                </CustomTypography>
              </BoxLayout>
            )}
          </BoxLayout>
          <BoxLayout customStyles={styles?.summaryBox}>
            <StackLayout
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              customStyles={styles?.summaryRow}
            >
              <CustomTypography variant="textSm" color="grayscale.500">
                Subtotal
              </CustomTypography>
              <CustomTypography variant="textSm" color="grayscale.500">
                £{paymentSummary.subtotal.toFixed(2)}
              </CustomTypography>
            </StackLayout>
            <StackLayout
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              customStyles={styles?.summaryRow}
            >
              <CustomTypography variant="textSm" color="grayscale.500">
                Fees
              </CustomTypography>
              <CustomTypography variant="textSm" color="grayscale.500">
                £{paymentSummary.fees.toFixed(2)}
              </CustomTypography>
            </StackLayout>
            <BoxLayout customStyles={styles?.summaryDivider} />
            <StackLayout
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              customStyles={styles?.summaryRow}
            >
              <CustomTypography variant="textSmMedium" color="grayscale.700">
                Total
              </CustomTypography>
              <CustomTypography variant="textSmMedium" color="grayscale.700">
                £{paymentSummary.total.toFixed(2)}
              </CustomTypography>
            </StackLayout>
          </BoxLayout>
        </BoxLayout>
      </StackLayout>

      {/* Sufficient Balance Card */}
      <BoxLayout customStyles={styles?.sufficientBalanceCard}>
        <BoxLayout customStyles={styles?.sufficientBalanceContent}>
          <CustomTypography variant="textMdMedium" color="grayscale.800">
            <CheckCircleOutlinedIcon
              iconColor="success.500"
              width="24px"
              height="24px"
              sx={styles?.checkIcon}
            />
            Sufficient Balance{" "}
          </CustomTypography>
          <CustomTypography
            variant="textSm"
            color="grayscale.500"
            customStyles={{ display: "block" }}
          >
            Your account has {accountInfo.availableBalance || "—"} available.
          </CustomTypography>
        </BoxLayout>
      </BoxLayout>
    </BoxLayout>
  );
}
