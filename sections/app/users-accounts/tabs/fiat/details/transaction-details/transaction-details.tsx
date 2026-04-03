"use client";
import Image from "next/image";
import { BasicCard, ChipStatus, BoxLayout, CustomTypography, CustomSkeleton, StackLayout } from "@root/components";
import { transactionDetailsStyles } from "./transaction-details.styles";
import useTransactionDetails from "./use-transaction-details";

const LoadingSkeleton: React.FC<{ customStyles?: any; width?: string }> = ({
    customStyles,
    width = "120px"
}) => (
    <CustomSkeleton
        variant="text"
        height={20}
        width={width}
        customStyles={customStyles}
    />
);

const ConditionalContent: React.FC<{
    isLoading: boolean;
    skeletonStyles?: any;
    skeletonWidth?: string;
    children: React.ReactNode;
}> = ({ isLoading, skeletonStyles, skeletonWidth, children }) => {
    if (isLoading) {
        return <LoadingSkeleton customStyles={skeletonStyles} width={skeletonWidth} />;
    }
    return <>{children}</>;
};


const DetailRow: React.FC<{ label: string; value: string; isLoading?: boolean }> = ({
    label,
    value,
    isLoading
}) => (
    <BoxLayout customStyles={transactionDetailsStyles?.detailRow}>
        <CustomTypography variant="textSm" customStyles={transactionDetailsStyles?.labelText}>
            {label}
        </CustomTypography>
        <ConditionalContent
            isLoading={isLoading || false}
            skeletonStyles={transactionDetailsStyles?.valueText}
        >
            <CustomTypography variant="textSm" customStyles={transactionDetailsStyles?.valueText}>
                {value || "-"}
            </CustomTypography>
        </ConditionalContent>
    </BoxLayout>
);

const TransactionDetails = ({
    transactionDetails,
    isLoading
}: {
    transactionDetails: any;
    isLoading: boolean
}) => {
    const {
        data,
        isDebit,
        isCredit,
        flagImage,
        showPurpose,
        currencyCode,
        amountDisplay,
        transferMethod,
        purposeCategory,
        showDescription,
        debitCreditLabel,
        purposeDescription,
    } = useTransactionDetails(transactionDetails, isLoading);

    return (
        <BasicCard customStyles={transactionDetailsStyles?.cardContainer}>
            <CustomTypography variant="textLgMedium" customStyles={transactionDetailsStyles?.title}>
                Details
            </CustomTypography>
            <BoxLayout customStyles={transactionDetailsStyles?.sectionBox}>
                <CustomTypography variant="textLgMedium">
                    {isCredit ? "Account Credited" : "Sender Details"}
                </CustomTypography>
                <DetailRow
                    label="Client ID"
                    value={data?.senderDetail?.clientId}
                    isLoading={isLoading}
                />
                <DetailRow
                    label="Customer"
                    value={data?.senderDetail?.customer || data?.customer}
                    isLoading={isLoading}
                />
            </BoxLayout>
            <BoxLayout customStyles={transactionDetailsStyles?.sectionBox}>
                <CustomTypography variant="textLgMedium">Beneficiary Details</CustomTypography>
                <DetailRow
                    label="Name"
                    value={data?.beneficiaryDetails?.name || data?.beneficiary || "-"}
                    isLoading={isLoading}
                />
                <DetailRow
                    label="Account Number"
                    value={data?.beneficiaryDetails?.accountNumber || "-"}
                    isLoading={isLoading}
                />
                <DetailRow
                    label="Sort Code"
                    value={data?.beneficiaryDetails?.sortCode || "-"}
                    isLoading={isLoading}
                />
            </BoxLayout>
            {showDescription && (
                <BoxLayout customStyles={transactionDetailsStyles?.sectionBoxColumn}>
                    <CustomTypography variant="textLgMedium">Description</CustomTypography>
                    <ConditionalContent
                        isLoading={isLoading}
                        skeletonStyles={transactionDetailsStyles?.contentText}
                    >
                        <CustomTypography variant="textSm" customStyles={transactionDetailsStyles?.contentText}>
                            {purposeDescription}
                        </CustomTypography>
                    </ConditionalContent>
                </BoxLayout>
            )}
            {showPurpose && (
                <BoxLayout customStyles={transactionDetailsStyles?.sectionBoxColumn}>
                    <CustomTypography variant="textLgMedium">Purpose of the Payment</CustomTypography>
                    <ConditionalContent
                        isLoading={isLoading}
                        skeletonStyles={transactionDetailsStyles?.contentText}
                    >
                        <CustomTypography variant="textSm" customStyles={transactionDetailsStyles?.contentText}>
                            {purposeCategory}
                        </CustomTypography>
                    </ConditionalContent>
                </BoxLayout>
            )}
            <StackLayout direction="row" spacing={2} justifyContent="space-between" alignItems="center" customStyles={transactionDetailsStyles?.gridSectionBox}>
                <StackLayout direction={{ md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ md: "center" }}>
                    <CustomTypography variant="textLgMedium">Transfer Type</CustomTypography>
                    <CustomTypography variant="textSmMedium">
                        {transferMethod}
                    </CustomTypography>
                </StackLayout>
                <BoxLayout customStyles={transactionDetailsStyles.gridItemWithBorders}>
                    <ConditionalContent
                        isLoading={isLoading}
                        skeletonStyles={transactionDetailsStyles.contentText}
                    >
                        <ChipStatus
                            label={debitCreditLabel}
                            type={isDebit ? "error" : isCredit ? "success" : "default"}
                            size="small"
                        />
                    </ConditionalContent>
                </BoxLayout>
                <BoxLayout>
                    <ConditionalContent
                        isLoading={isLoading}
                        skeletonStyles={transactionDetailsStyles.contentText}
                    >
                        <StackLayout direction="row" spacing={1} alignItems="center">
                            {currencyCode && (
                                <Image
                                    src={flagImage}
                                    alt={currencyCode}
                                    width={20}
                                    height={20}
                                    style={{ borderRadius: "50%" }}
                                />
                            )}
                            <CustomTypography variant="textSmMedium">
                                {amountDisplay}
                            </CustomTypography>
                        </StackLayout>
                    </ConditionalContent>
                </BoxLayout>
            </StackLayout>
        </BasicCard>
    );
};

export default TransactionDetails;
