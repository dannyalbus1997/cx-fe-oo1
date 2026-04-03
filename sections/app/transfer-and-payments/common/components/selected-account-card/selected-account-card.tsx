"use client";
import { IconButton } from "@mui/material";
import Image from "next/image";
import {
  BoxLayout,
  CustomTypography,
  StackLayout,
  CrossRoundedIcon,
} from "@root/components";
import type { SelectedAccountCardProps } from "./selected-account-card.interface";
import { ACCOUNT_TYPES } from "@root/constants/strings";
import { selectedAccountCardStyles } from "./selected-account-card.styles";

export const SelectedAccountCard: React.FC<SelectedAccountCardProps> = ({
  account,
  onRemove,
  getFlagImage,
  getCurrencySymbol,
  accountType = ACCOUNT_TYPES?.SENDER,
}) => {
  const isSenderOrReceiver =
    accountType === ACCOUNT_TYPES?.SENDER || accountType === ACCOUNT_TYPES?.RECEIVER;
  const isBeneficiary = accountType === ACCOUNT_TYPES?.BENEFICIARY;

  return isSenderOrReceiver
    ? (() => {
        const currencyCode = account?.currencyCode;
        const accountId = account?.internalAccountId;
        const bic = account?.bic;
        const balance = account?.availableBalance;
        const flagImage = getFlagImage(currencyCode);

        return (
          <StackLayout
            direction="row"
            spacing={1.5}
            alignItems="center"
            justifyContent="space-between"
            customStyles={selectedAccountCardStyles?.accountDisplayContainer}
          >
            <StackLayout direction="row" spacing={1.5} alignItems="center">
              <Image
                src={flagImage}
                alt={currencyCode || ""}
                width={48}
                height={48}
                style={selectedAccountCardStyles?.imageStyle}
              />
              <BoxLayout>
                <CustomTypography variant="textSm" color="grayscale.500" fontWeight={700}>
                  {accountId || ""}
                </CustomTypography>
                <CustomTypography variant="textXs" color="grayscale.500">
                  {bic || "---"}
                </CustomTypography>
              </BoxLayout>
            </StackLayout>
            <StackLayout direction="row" spacing={2} alignItems="center">
              <BoxLayout>
                <CustomTypography variant="textSm" color="grayscale.500">
                  Available Balance
                </CustomTypography>
                <CustomTypography variant="textLgMedium" color="grayscale.800" sx={{ mb: 0.5 }}>
                  {getCurrencySymbol(currencyCode)}
                  {balance || "0.00"}
                </CustomTypography>
              </BoxLayout>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove();
                }}
              >
                <CrossRoundedIcon width="24px" height="24px" />
              </IconButton>
            </StackLayout>
          </StackLayout>
        );
      })()
    : isBeneficiary
      ? (() => {
          const currencyCode = account?.currencyCode;
          const flagImage = getFlagImage(currencyCode || "GBP");
          const beneficiaryName = account?.accountFriendlyName || "";
          const accountNumber = account?.accountNumber;
          const iban = account?.iban;
          const bic = account?.bicSwift;
          const bankName = account?.bankName;

          return (
            <StackLayout customStyles={selectedAccountCardStyles?.accountDisplayContainer}>
              <StackLayout
                direction="row"
                spacing={1.5}
                alignItems="center"
                justifyContent="space-between"
                width="100%"
              >
                <StackLayout direction="row" spacing={1.5} alignItems="center">
                  <Image
                    src={flagImage}
                    alt={currencyCode || ""}
                    width={48}
                    height={48}
                    style={selectedAccountCardStyles?.imageStyle}
                  />
                  <BoxLayout>
                    <CustomTypography variant="textSm" color="grayscale.500" fontWeight={700}>
                      {beneficiaryName || ""}
                    </CustomTypography>
                    <CustomTypography variant="textXs" color="grayscale.500">
                      {accountNumber || iban || "---"}
                    </CustomTypography>
                    <CustomTypography variant="textXs" color="grayscale.500">
                      {bic || "---"}
                    </CustomTypography>
                  </BoxLayout>
                </StackLayout>
                <StackLayout direction="row" spacing={1} alignItems="center">
                  <CustomTypography variant="textSm" color="grayscale.500">
                    {bankName || "---"}
                  </CustomTypography>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove();
                    }}
                  >
                    <CrossRoundedIcon width="24px" height="24px" />
                  </IconButton>
                </StackLayout>
              </StackLayout>
            </StackLayout>
          );
        })()
      : null;
};

export default SelectedAccountCard;


