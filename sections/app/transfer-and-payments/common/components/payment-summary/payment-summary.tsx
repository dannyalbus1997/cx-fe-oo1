"use client";

import React from "react";
import { BoxLayout, CustomTypography, StackLayout } from "@root/components";
import { paymentSummaryStyles } from "./payment-summary.style";

const PaymentSummary: React.FC<{
  amount: string;
  processingFee: number;
  totalAmount: number;
}> = ({ amount, processingFee, totalAmount }) => {
  return (
    <BoxLayout customStyles={paymentSummaryStyles.paymentSummaryContainer}>
      <CustomTypography
        variant="textSmBold"
        color="grayscale.500"
        customStyles={paymentSummaryStyles.paymentSummaryTitle}
      >
        Payment Summary
      </CustomTypography>
      <StackLayout spacing={0.5}>
        <BoxLayout customStyles={paymentSummaryStyles.summaryRow}>
          <CustomTypography variant="textSm" color="grayscale.500">
            Transfer Amount
          </CustomTypography>
          <CustomTypography variant="textSm" color="grayscale.500">
            {amount}
          </CustomTypography>
        </BoxLayout>
        <BoxLayout customStyles={paymentSummaryStyles.summaryRow}>
          <CustomTypography variant="textSm" color="grayscale.500">
            Processing Fee
          </CustomTypography>
          <CustomTypography variant="textSm" color="grayscale.500">
            {processingFee}
          </CustomTypography>
        </BoxLayout>
        <BoxLayout customStyles={paymentSummaryStyles.summaryDivider} />
        <BoxLayout customStyles={paymentSummaryStyles.totalAmountRow}>
          <CustomTypography variant="textSmMedium" color="primary.dark">
            Total Amount
          </CustomTypography>
          <CustomTypography variant="textSmMedium" color="primary.dark">
            {totalAmount}
          </CustomTypography>
        </BoxLayout>
      </StackLayout>
    </BoxLayout>
  );
};

export default PaymentSummary;


