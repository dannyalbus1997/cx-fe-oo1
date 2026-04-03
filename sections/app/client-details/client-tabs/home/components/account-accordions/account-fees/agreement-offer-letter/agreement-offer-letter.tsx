"use client";

import React from "react";
import {
  CustomModal,
  CustomTypography,
  Button,
} from "@root/components";
import { appLogoBlack } from "@root/assets/common";
import { styles } from "./agreement-offer-letter.style";
import { Box, Checkbox, FormControlLabel } from "@mui/material";
import { useAgreementOfferLetter } from "./use-agreement-offer-letter";
import {
  AGREEMENT_CHECKBOX_LABEL,
  AGREEMENT_SECTIONS,
} from "./agreement-offer-letter.data";
import type { AgreementOfferLetterModalProps } from "./agreement-offer-letter.interface";

const SWIFT_ONBOARDING_ROW = {
  label: "Onboarding Fees (KYC/KYB)",
  value: "USD 0.00",
} as const;

type PricingRows = {
  monthlyDisplay: string;
  minBalanceDisplay: string;
  incomingLabel: string;
  outgoingLabel: string;
};

type FeeTableRow =
  | { type: "section"; label: string }
  | {
    type: "row";
    label: string;
    valueKey?: keyof PricingRows;
    fallback?: string;
    value?: string;
  };

const FEE_TABLE_ROWS: FeeTableRow[] = [
  { type: "row", label: "Monthly Maintenance Fee", valueKey: "monthlyDisplay", fallback: "USD 0.00 / month" },
  { type: "row", label: "Minimum Balance", valueKey: "minBalanceDisplay", fallback: "USD 0.00" },
  { type: "section", label: "Payments" },
  { type: "row", label: "Incoming Fee", valueKey: "incomingLabel", fallback: "Free" },
  { type: "row", label: "Outgoing Fee", valueKey: "outgoingLabel", fallback: "Free" },
  { type: "section", label: "Other Fees" },
  { type: "row", label: "Payment Confirmation Fee", value: "Free (Available Online)" },
  { type: "row", label: "Account Closing Fee", value: "Free" },
];

const AgreementOfferLetterModal: React.FC<AgreementOfferLetterModalProps> = (
  props
) => {
  const { open } = props;
  const {
    acknowledged,
    introText,
    handleClose,
    handleAcknowledgeChange,
    handleDownloadPdf,
    handleSendOfferLetter,
    pricingRows,
    signatureInfo,
    pdfContentRef,
  } = useAgreementOfferLetter(props);

  const isSigned = signatureInfo.status === "Signed";
  const isUnsigned = signatureInfo.status === "Unsigned";
  const isSendOfferLetterDisabled = isUnsigned || !acknowledged;

  const footerButtonConfig = isSigned
    ? [
      { label: "Cancel", variant: "outlined" as const, onClick: handleClose, styleKey: "cancelBtn" as const },
      { label: "Download", variant: "outlined" as const, onClick: handleDownloadPdf, styleKey: "downloadPdfBtn" as const },
    ]
    : [
      { label: "Download PDF", variant: "outlined" as const, onClick: handleDownloadPdf, styleKey: "downloadPdfBtn" as const },
      { label: "Send Offer Letter", variant: "contained" as const, onClick: handleSendOfferLetter, disabled: isSendOfferLetterDisabled, styleKey: "sendOfferLetterBtn" as const },
    ];

  const footerActions = (
    <Box sx={{ ...styles.dialogActionBox, width: "100%" }}>
      {footerButtonConfig?.map((btn) => (
        <Button
          key={btn.label}
          variant={btn.variant}
          onClick={btn.onClick}
          disabled={"disabled" in btn ? btn.disabled : false}
        >
          {btn.label}
        </Button>
      ))}
    </Box>
  );

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Agreement & Offer Letter"
      maxWidth="sm"
      paperSx={{ height: 800 }}
      hideAcceptBtn
      hideCancelBtn
      dialogAction={footerActions}
      isSubmitButton
    >
      <Box sx={styles.contentRoot}>
        <Box ref={pdfContentRef} sx={styles.scrollableBox}>
          <Box sx={styles.headerBox}>
            <Box
              component="img"
              src={typeof appLogoBlack === "string" ? appLogoBlack : appLogoBlack?.src}
              alt="Cosmonyx"
              sx={{ width: 120, height: 32, objectFit: "contain", ...styles.logoIcon }}
            />
            <CustomTypography
              variant="textXsBold"
              color="grayscale.700"
            >
              Personal Banking Services Agreement
            </CustomTypography>
          </Box>
          <CustomTypography
            variant="textXs"
            color="grayscale.500"
            customStyles={styles.agreementBodyTypography}
          >
            {introText}
          </CustomTypography>
          {AGREEMENT_SECTIONS?.map((section, i) => (
            <Box key={i}>
              <CustomTypography
                variant="textXsMedium"
                color="grayscale.800"
                customStyles={styles.agreementHeading}
              >
                {section.heading}
              </CustomTypography>
              {section.subHeadings.map((text, j) => (
                <CustomTypography
                  key={j}
                  variant="textXs"
                  color="grayscale.700"
                  customStyles={styles.agreementSubHeading}
                >
                  {text}
                </CustomTypography>
              ))}
            </Box>
          ))}

          <Box sx={{ mt: 2 }}>
            <CustomTypography
              variant="textXsMedium"
              color="grayscale.900"
              customStyles={styles.annexTitle}
            >
              Annex A - Pricing of Services
            </CustomTypography>
            <CustomTypography
              variant="textXsBold"
              color="grayscale.900"
              customStyles={styles.annexSectionHeading}
            >
              SWIFT IBAN
            </CustomTypography>
            <Box component="table" sx={styles.pricingTable}>
              <tbody>
                <tr>
                  <td>
                    <CustomTypography variant="textXs" color="grayscale.900">
                      {SWIFT_ONBOARDING_ROW.label}
                    </CustomTypography>
                  </td>
                  <td>
                    <CustomTypography variant="textXs" color="grayscale.900">
                      {SWIFT_ONBOARDING_ROW.value}
                    </CustomTypography>
                  </td>
                </tr>
              </tbody>
            </Box>
            <Box component="hr" sx={styles.annexDivider} />
            <Box component="table" sx={styles.pricingTable}>
              <tbody>
                {FEE_TABLE_ROWS.map((row, index) =>
                  row.type === "section" ? (
                    <tr key={`${row.label}-${index}`}>
                      <Box
                        component="td"
                        colSpan={2}
                        sx={{
                          fontWeight: 700,
                          backgroundColor: "transparent",
                          textAlign: "left",
                        }}
                      >
                        <CustomTypography variant="textXs" color="grayscale.900" fontWeight={700}>
                          {row.label}
                        </CustomTypography>
                      </Box>
                    </tr>
                  ) : (
                    <tr key={`${row.label}-${index}`}>
                      <td>
                        <CustomTypography variant="textXs" color="grayscale.900">
                          {row.label}
                        </CustomTypography>
                      </td>
                      <td>
                        <CustomTypography variant="textXs" color="grayscale.900">
                          {row.value ??
                            (row.valueKey ? pricingRows?.[row.valueKey] ?? row.fallback : row.fallback) ??
                            ""}
                        </CustomTypography>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </Box>
            <Box p={0.5} mt={2}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={
                      signatureInfo.status === "Signed" || signatureInfo.status === "Unsigned"
                        ? true
                        : acknowledged
                    }
                    onChange={handleAcknowledgeChange}
                    disabled={
                      signatureInfo.status === "Signed" || signatureInfo.status === "Unsigned"
                    }
                    sx={styles.checkbox}
                  />
                }
                label={
                  <CustomTypography
                    variant="textSm"
                    color="grayscale.600"
                  >
                    {AGREEMENT_CHECKBOX_LABEL}
                  </CustomTypography>
                }
                sx={styles.formControlLabel}
              />
            </Box>
            <Box sx={styles.signatureBlock}>
              <CustomTypography variant="textXs" color="grayscale.800">
                Status:{" "}
                <Box
                  component="span"
                  sx={{
                    color:
                      signatureInfo.status === "Signed"
                        ? "success.main"
                        : signatureInfo.status === "Draft"
                          ? "grayscale.600"
                          : "error.main",
                  }}
                >
                  {signatureInfo.status}
                </Box>
              </CustomTypography>
              {signatureInfo.status === "Signed" && (
                <>
                  <CustomTypography variant="textXs" color="grayscale.800">
                    Date/Time: {signatureInfo.dateTime}
                  </CustomTypography>
                </>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </CustomModal>
  );
};

export default AgreementOfferLetterModal;
