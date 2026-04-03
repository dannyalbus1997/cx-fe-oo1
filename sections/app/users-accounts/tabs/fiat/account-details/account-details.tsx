"use client";

import {
  Button,
  BoxLayout,
  BasicCard,
  ChipStatus,
  CustomTypography,
  CustomSkeleton,
  NoContentFound,
} from "@root/components";
import useAccountDetails from "./use-account-details";
import { accountDetailsStyles } from "./account-details.styles";
import type { AccountDetailItem, AccountDetailsProps } from "./account-details.interface";

const AccountDetails = ({ selectedCardId }: AccountDetailsProps) => {
  const { isLoading, singleAccountData, handleMakePayment, mappedAccountDetails } = useAccountDetails(selectedCardId);

  if (isLoading) {
    return (
      <BasicCard customStyles={accountDetailsStyles.card}>
        <BoxLayout customStyles={accountDetailsStyles.headerContainer}>
          <BoxLayout customStyles={accountDetailsStyles.currencyChipContainer}>
            <CustomSkeleton width={60} height={20} />
            <CustomSkeleton width={80} height={24} variant="rounded" />
          </BoxLayout>
          <CustomSkeleton width={120} height={36} variant="rounded" customStyles={{ width: { xs: "100%", sm: 120 } }} />
        </BoxLayout>

        <BoxLayout customStyles={accountDetailsStyles.detailsContainer}>
          <CustomSkeleton width="40%" height={24} customStyles={{ mb: 2 }} />

          {Array.from({ length: 4 }).map((_, index) => (
            <BoxLayout
              key={`skeleton-${index}`}
              customStyles={accountDetailsStyles.detailItem}
            >
              <CustomSkeleton width="30%" height={16} />
              <CustomSkeleton width="50%" height={16} />
            </BoxLayout>
          ))}
        </BoxLayout>
      </BasicCard>
    );
  }

  return (
    <BasicCard customStyles={accountDetailsStyles.card}>
      <BoxLayout customStyles={accountDetailsStyles.headerContainer}>
        <BoxLayout customStyles={accountDetailsStyles.currencyChipContainer}>
          <CustomTypography variant="xsBold">{singleAccountData?.currencyCode}</CustomTypography>
          {singleAccountData?.status !== undefined && singleAccountData?.status !== null && (
            <ChipStatus label={singleAccountData?.status ? "ACTIVE" : "INACTIVE"} type={singleAccountData?.status ? "success" : "default"} />
          )}
        </BoxLayout>
        <Button
          variant="contained"
          sx={accountDetailsStyles.makePaymentButton}
          onClick={handleMakePayment}
        >
          Make Payment
        </Button>
      </BoxLayout>

      {mappedAccountDetails && mappedAccountDetails.length > 0 ? (
        <BoxLayout customStyles={accountDetailsStyles.detailsContainer}>
          <CustomTypography variant="textLgMedium">Account Details</CustomTypography>

          {mappedAccountDetails.map((item: AccountDetailItem) => (
            <BoxLayout
              key={item.label}
              customStyles={accountDetailsStyles.detailItem}
            >
              <CustomTypography variant="textSm">{item.label}</CustomTypography>
              <CustomTypography variant="textSm">{item.value}</CustomTypography>
            </BoxLayout>
          ))}
        </BoxLayout>
      ) : (
        <NoContentFound message="No account details found" messageVisibility={true} imageVisibility={false} height="100%" />
      )}
    </BasicCard>
  );
};

export default AccountDetails;
