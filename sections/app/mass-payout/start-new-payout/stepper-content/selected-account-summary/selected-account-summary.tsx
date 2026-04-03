"use client";

import { BoxLayout, CustomTypography } from "@root/components";
import type { SelectedAccountSummaryProps } from "./selected-account-summary.interface";

const wrapperStyles = {
  display: "flex",
  gap: 1,
  alignItems: "flex-end",
  justifyContent: "flex-end",
  flexWrap: "wrap",
  mb: 4,
};

export const SelectedAccountSummary: React.FC<SelectedAccountSummaryProps> = ({ data }) => {
  return (
    <BoxLayout customStyles={wrapperStyles}>
      {data ? (
        <>
          <BoxLayout
            customStyles={{
              display: "flex",
              flexDirection: "column",
              bgcolor: "grayscale.100",
              borderRadius: "12px",
              padding: 1,
            }}
          >
            <CustomTypography variant="textSm" color="grayscale.500">
              {data.accountLabel}
            </CustomTypography>
            <CustomTypography variant="textMdMedium" color="grayscale.800">
              {data.accountNumber} – {data.paymentMethod}
            </CustomTypography>
          </BoxLayout>
          <BoxLayout
            customStyles={{
              p: 1,
              borderRadius: "12px",
              bgcolor: "success.100",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CustomTypography variant="textSm" color="grayscale.500">
              Available Balance
            </CustomTypography>
            <CustomTypography variant="textMdMedium" color="success.500">
              {data.balance}
            </CustomTypography>
          </BoxLayout>
        </>
      ) : (
        <BoxLayout
          customStyles={{
            display: "flex",
            flexDirection: "column",
            bgcolor: "grayscale.100",
            borderRadius: "12px",
            padding: 1.5,
            minWidth: 280,
          }}
        >
          <CustomTypography variant="textSm" color="grayscale.500">
            Selected account & balance
          </CustomTypography>
          <CustomTypography variant="textMdMedium" color="grayscale.600">
            Complete Step 1 and select a source account to see details here.
          </CustomTypography>
        </BoxLayout>
      )}
    </BoxLayout>
  );
};
