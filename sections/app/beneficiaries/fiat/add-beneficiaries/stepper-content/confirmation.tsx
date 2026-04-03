"use client";

import React, { useMemo } from "react";
import { Box, Typography, Card, Grid2, Button } from "@mui/material";
import dayjs from "dayjs";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import BusinessIcon from "@mui/icons-material/Business";
import Image from "next/image";
import {
  PersonProfileIcon,
  CheckCircleIcon,
  PymentMethodsIcon,
  WatchLaterRoundedIcon,
  WarningIcon,
  EditNewIcon,
} from "@root/components/icons";
import { PaymentMethodIcon, CreditCardIcon } from "@root/images";
import MassPayoutIcon from "@root/assets/dashboard-icons-super-admin/mass-payout-icon";
import type { BeneficiaryFormData } from "../use-add-beneficiaries";

interface ConfirmationProps {
  goToStep?: (step: number) => void;
  onNext?: () => void;
  onBack?: () => void;
  formData?: BeneficiaryFormData;
  isSubmitting?: boolean;
}

const Confirmation = ({ goToStep, onNext, onBack, formData, isSubmitting }: ConfirmationProps) => {
  const formatDate = (date: string | null | undefined) => {
    if (!date) return "-";
    const d = dayjs(date);
    return d.isValid() ? d.format("DD/MM/YYYY") : String(date);
  };

  const getCountryName = (country: any) => {
    if (!country) return "-";
    if (typeof country === "string") return country;
    return country?.name || country?.country || "-";
  };

  const beneficiaryDetailsData = useMemo(() => {
    if (!formData) return { left: [], right: [] };

    const isIndividual = formData.beneficiaryType === "individual";
    const left: Array<{ label: string; value: string }> = [];
    const right: Array<{ label: string; value: string }> = [];

    if (isIndividual) {
      left.push(
        { label: "First Name", value: formData.firstName || "-" },
        { label: "Friendly Name", value: formData.friendlyName || "-" },
        { label: "Currency", value: formData.currency || "-" }
      );
      right.push(
        { label: "Last Name", value: formData.lastName || "-" },
        { label: "Date of Birth", value: formatDate(formData.dateOfBirth) },
        { label: "Country", value: getCountryName(formData.bankCountry) }
      );
    } else {
      left.push(
        { label: "Company Name", value: formData.companyName || "-" },
        { label: "Friendly Name", value: formData.friendlyName || "-" },
        { label: "Currency", value: formData.currency || "-" }
      );
      right.push(
        { label: "Country", value: getCountryName(formData.bankCountry) }
      );
    }

    return { left, right };
  }, [formData]);

  const bankAccountData = useMemo(() => {
    if (!formData || !formData.paymentMethod) return { left: [], right: [] };

    const leftMap = new Map<string, { label: string; value: string }>();
    const rightMap = new Map<string, { label: string; value: string }>();

    const addToLeft = (label: string, value: string) => {
      if (!leftMap.has(label)) {
        leftMap.set(label, { label, value });
      }
    };
    const addToRight = (label: string, value: string) => {
      if (!rightMap.has(label)) {
        rightMap.set(label, { label, value });
      }
    };

    const paymentMethods = Array.isArray(formData.paymentMethod) ? formData.paymentMethod : [formData.paymentMethod];

    if (paymentMethods.includes("FASTER_PAYMENTS") || paymentMethods.includes("SEPA") || paymentMethods.includes("SWIFT")) {
      addToLeft("Bank Account Holder Name", formData.bankAccountHolderName || "-");
    }

    if (paymentMethods.includes("FASTER_PAYMENTS") || formData.currency === "GBP") {
      addToRight("Account Number", formData.accountNumber || "-");
      addToLeft("Sort Code", formData.sortCode || "-");
    }

    if (paymentMethods.includes("SWIFT")) {
      addToRight("Beneficiary's Address", formData.beneficiaryAddress || "-");
      addToLeft("BIC/SWIFT Code", formData.bicSwiftCode || "-");
      addToRight("IBAN", formData.iban || "-");
      addToRight("Beneficiary's Postal Code", formData.beneficiaryPostalCode || "-");
    }



    if (paymentMethods.includes("SWIFT")) {
      addToLeft("Beneficiary's City", formData.beneficiaryCity || "-");
      addToLeft("Beneficiary's Country", getCountryName(formData.beneficiaryCountry));
    }

    if (paymentMethods.includes("SEPA")) {
      addToLeft("BIC/SWIFT Code", formData.bicSwiftCode || "-");
      addToRight("IBAN", formData.iban || "-");
    }

    if (paymentMethods.length > 0) {
      addToRight("Recipient Reference", formData.recepientReference || "-");
    }

    return { left: Array.from(leftMap.values()), right: Array.from(rightMap.values()) };
  }, [formData]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1,
        pt: { xs: 1, md: 2 },
        pl: { xs: 1, md: 2 },
        pr: { xs: 1, md: 0 },
      }}
    >
      <Box
        sx={{
          border: "1px solid",
          borderColor: "grayscale.300",
          borderRadius: "6px",
          padding: "16px",
          display: "flex",
          bgcolor: "common.white",
          flexDirection: { xs: "column", sm: "row", md: "row" },
          alignItems: { xs: "center", sm: "center", md: "center" },
          gap: { xs: 2, sm: 2, md: 2 },
        }}
      >
        <Box
          sx={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            bgcolor: "success.500",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <CheckCircleIcon
            width="24px"
            height="24px"
            iconColor="common.white"
          />
        </Box>

        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            textAlign: { xs: "center", sm: "left", md: "left" },
            width: { xs: "100%", sm: "auto", md: "auto" },
          }}
        >
          <Typography variant="textLgMedium" color="grayscale.800">
            Review Beneficiary Details
          </Typography>
          <Typography variant="textXs" color="grayscale.500">
            Please review all information before adding the beneficiary
          </Typography>
        </Box>

        <Button
          variant="outlined"
          onClick={() => goToStep?.(0)}
          startIcon={<EditNewIcon width="16px" height="16px" iconColor="grayscale.800" />}
          sx={{
            borderColor: "grayscale.300",
            color: "grayscale.800",
            textTransform: "none",
            flexShrink: 0,
            width: { xs: "100%", sm: "auto", md: "auto" },
            "&:hover": {
              borderColor: "grayscale.400",
              bgcolor: "grayscale.50",
            },
          }}
        >
          Edit Details
        </Button>
      </Box>

      <Card
        sx={{
          mt: { xs: 2, md: 3 },
          width: "100%",
          maxWidth: "1920px",
          borderRadius: "12px",
          border: "1px solid",
          borderColor: "grayscale.300",
          padding: { xs: 2, md: 3 },
          bgcolor: "common.white",
          boxShadow: "none",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              justifyContent: "flex-start",
              alignItems: "flex-start",
              gap: { xs: 2, lg: 4 },
            }}
          >
            <Box sx={{ flex: 1, maxWidth: { xs: "100%", lg: "400px" }, width: { xs: "100%", lg: "auto" } }}>
              <Typography variant="textLgBold" color="grayscale.800">
                Beneficiary Type
              </Typography>


              <Typography variant="textSm" color="grayscale.600" sx={{ mt: 0.5, display: "block" }}>
                Whether you've added a corporate or individual
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
                alignItems: "flex-start",
                flexShrink: 0,
                width: { xs: "100%", lg: "auto" },
              }}
            >
              <Typography variant="textSm" color="grayscale.800">
                Beneficiary Type <span style={{ color: "#d32f2f" }}>*</span>
              </Typography>

              <Box
                sx={{
                  width: { xs: "100%", lg: "440px" },
                  minHeight: { xs: "auto", lg: "76px" },
                  height: { xs: "auto", lg: "76px" },
                  borderRadius: "12px",
                  border: "1px solid #5912C5",
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  bgcolor: "common.white",
                }}
              >
                <Box
                  sx={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "8px",
                    bgcolor: "primary.100",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {formData?.beneficiaryType === "corporate" ? (
                    <BusinessIcon
                      sx={{
                        fontSize: "24px",
                        color: "primary.800",
                      }}
                    />
                  ) : (
                    <PersonOutlineIcon
                      sx={{
                        fontSize: "24px",
                        color: "primary.800",
                      }}
                    />
                  )}
                </Box>

                <Typography
                  variant="textSmMedium"
                  color="grayscale.900"
                  sx={{ flex: 1 }}
                >
                  {formData?.beneficiaryType === "corporate" ? "Corporate" : "Individual"}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    bgcolor: "success.100",
                    borderRadius: "4px",
                    px: 1,
                    py: 0.5,
                  }}
                >
                  <CheckCircleIcon
                    sx={{
                      fontSize: "16px",
                      color: "success.600",
                    }}
                  />
                  <Typography
                    variant="textSm"

                  >
                    Selected
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "12px",
              padding: { xs: 2, md: "16px" },
              bgcolor: "common.white",
              alignSelf: "flex-start",
              ml: { xs: 0, lg: "calc(400px + 32px)" },
              width: { xs: "100%", lg: "calc(100% - 400px - 32px)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <PersonProfileIcon
                width="20px"
                height="20px"
                iconColor="primary.800"
              />
              <Typography variant="textMdBold" color="grayscale.800">
                Beneficiary Details
              </Typography>
            </Box>

            <Grid2 container spacing={{ xs: 2, md: 3 }}>
              <Grid2 size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  {beneficiaryDetailsData.left.map((item, index) => (
                    <Box key={index} sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                        {item.label}
                      </Typography>
                      <Typography variant="textSmBold" color="grayscale.900">
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Grid2>

              <Grid2 size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  {beneficiaryDetailsData.right.map((item, index) => (
                    <Box key={index} sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                        {item.label}
                      </Typography>
                      <Typography variant="textSmBold" color="grayscale.900">
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Grid2>
            </Grid2>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "12px",
              padding: { xs: 2, md: "16px" },
              bgcolor: "common.white",
              alignSelf: "flex-start",
              ml: { xs: 0, lg: "calc(400px + 32px)" },
              width: { xs: "100%", lg: "calc(100% - 400px - 32px)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Image
                  src={PaymentMethodIcon}
                  alt="Payment Method"
                  width={20}
                  height={20}
                  unoptimized
                  style={{
                    width: "20px",
                    height: "20px",
                    objectFit: "contain",
                  }}
                />
              </Box>
              <Typography variant="textMdBold" color="grayscale.800">
                Payment Method
              </Typography>
            </Box>

            {formData?.paymentMethod && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  gap: 1.5,
                }}
              >
                {(() => {
                  const paymentMethods = Array.isArray(formData.paymentMethod) ? formData.paymentMethod : [formData.paymentMethod];
                  return (
                    <>
                      {paymentMethods.includes("FASTER_PAYMENTS") && (
                        <Box
                          sx={{
                            flex: 1,
                            border: "1px solid",
                            borderColor: "grayscale.300",
                            borderRadius: "12px",
                            padding: "12px",
                            bgcolor: "common.white",
                            position: "relative",
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.75,
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <PymentMethodsIcon
                                sx={{
                                  fontSize: "24px",
                                  color: "primary.800",
                                }}
                              />
                              <Typography variant="textSmBold" color="grayscale.900">
                                Faster Payments
                              </Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                                bgcolor: "success.100",
                                borderRadius: "4px",
                                px: 1,
                                py: 0.5,
                              }}
                            >
                              <CheckCircleIcon
                                width="16px"
                                height="16px"
                                iconColor="success.600"
                              />
                              <Typography
                                variant="textSm"

                              >
                                Selected
                              </Typography>
                            </Box>
                          </Box>
                          <Typography variant="textSm" color="grayscale.600">
                            Instant payments within the UK. Funds should arrive within a maximum of 2 hours.
                          </Typography>
                        </Box>
                      )}
                      {paymentMethods.includes("SWIFT") && (
                        <Box
                          sx={{
                            flex: 1,
                            border: "1px solid",
                            borderColor: "grayscale.300",
                            borderRadius: "12px",
                            padding: "12px",
                            bgcolor: "common.white",
                            position: "relative",
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.75,
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <Box
                                sx={{
                                  width: "24px",
                                  height: "24px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flexShrink: 0,
                                }}
                              >
                                <Image
                                  src={CreditCardIcon}
                                  alt="SWIFT"
                                  width={24}
                                  height={24}
                                  unoptimized
                                  style={{
                                    width: "24px",
                                    height: "24px",
                                    objectFit: "contain",
                                  }}
                                />
                              </Box>
                              <Typography variant="textSmBold" color="grayscale.900">
                                SWIFT
                              </Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                                bgcolor: "success.100",
                                borderRadius: "4px",
                                px: 1,
                                py: 0.5,
                              }}
                            >
                              <CheckCircleIcon
                                width="16px"
                                height="16px"
                                iconColor="success.600"
                              />
                              <Typography
                                variant="textSm"

                              >
                                Selected
                              </Typography>
                            </Box>
                          </Box>
                          <Typography variant="textSm" color="grayscale.600">
                            Global payments. Funds should arrive within 2-5 working days depending on destination country and intermediary banks.
                          </Typography>
                        </Box>
                      )}
                      {paymentMethods.includes("CHAPS") && (
                        <Box
                          sx={{
                            flex: 1,
                            border: "1px solid",
                            borderColor: "grayscale.300",
                            borderRadius: "12px",
                            padding: "12px",
                            bgcolor: "common.white",
                            position: "relative",
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.75,
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <WatchLaterRoundedIcon
                                width="24px"
                                height="24px"
                                iconColor="primary.800"
                              />
                              <Typography variant="textSmBold" color="grayscale.900">
                                CHAPS
                              </Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                                bgcolor: "success.100",
                                borderRadius: "4px",
                                px: 1,
                                py: 0.5,
                              }}
                            >
                              <CheckCircleIcon
                                width="16px"
                                height="16px"
                                iconColor="success.600"
                              />
                              <Typography
                                variant="textSm"

                              >
                                Selected
                              </Typography>
                            </Box>
                          </Box>
                          <Typography variant="textSm" color="grayscale.600">
                            High value payments within the UK. Funds should arrive within 2 hours on business days if instructed before 2:30 PM GMT.
                          </Typography>
                        </Box>
                      )}
                      {paymentMethods.includes("SEPA") && (
                        <Box
                          sx={{
                            flex: 1,
                            border: "1px solid",
                            borderColor: "grayscale.300",
                            borderRadius: "12px",
                            padding: "12px",
                            bgcolor: "common.white",
                            position: "relative",
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.75,
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <PymentMethodsIcon
                                sx={{
                                  fontSize: "24px",
                                  color: "primary.800",
                                }}
                              />
                              <Typography variant="textSmBold" color="grayscale.900">
                                SEPA
                              </Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                                bgcolor: "success.100",
                                borderRadius: "4px",
                                px: 1,
                                py: 0.5,
                              }}
                            >
                              <CheckCircleIcon
                                width="16px"
                                height="16px"
                                iconColor="success.600"
                              />
                              <Typography
                                variant="textSm"

                              >
                                Selected
                              </Typography>
                            </Box>
                          </Box>
                          <Typography variant="textSm" color="grayscale.600">
                            Payments within EUR zone sent via the SEPA or SEPA Instant scheme.
                          </Typography>
                        </Box>
                      )}
                    </>
                  );
                })()}
              </Box>
            )}
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              border: "1px solid",
              borderColor: "grayscale.300",
              borderRadius: "12px",
              padding: { xs: 2, md: "16px" },
              bgcolor: "common.white",
              alignSelf: "flex-start",
              ml: { xs: 0, lg: "calc(400px + 32px)" },
              width: { xs: "100%", lg: "calc(100% - 400px - 32px)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <MassPayoutIcon
                sx={{
                  fontSize: "23px",
                  color: "#312E81",
                  "& path": {
                    fill: "#312E81",
                  },
                }}
              />
              <Typography variant="textMdBold" color="grayscale.800">
                Bank Account & Address Details
              </Typography>
            </Box>

            {bankAccountData.left.length > 0 || bankAccountData.right.length > 0 ? (
              <Grid2 container spacing={{ xs: 2, md: 3 }}>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    {bankAccountData.left.map((item, index) => (
                      <Box key={index} sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                          {item.label}
                        </Typography>
                        <Typography variant="textSmBold" color="grayscale.900">
                          {item.value}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Grid2>

                <Grid2 size={{ xs: 12, md: 6 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    {bankAccountData.right.map((item, index) => (
                      <Box key={index} sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography variant="textSm" color="grayscale.600" sx={{ mb: 0.5 }}>
                          {item.label}
                        </Typography>
                        <Typography variant="textSmBold" color="grayscale.900">
                          {item.value}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Grid2>
              </Grid2>
            ) : (
              <Typography variant="textSm" color="grayscale.600">
                No bank account details available
              </Typography>
            )}


          </Box>

          <Box
            sx={{
              border: "1px solid",
              borderColor: "#EAB308",
              borderRadius: "6px",
              backgroundColor: "#FEF9C3",
              padding: "16px",
              ml: { xs: 0, lg: "calc(400px + 32px)" },
              width: { xs: "100%", lg: "calc(100% - 400px - 32px)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}>
              <WarningIcon iconColor="warning.500" width="24px" height="24px" />
              <Typography variant="textMdMedium" color="grayscale.800">
                Important Notice
              </Typography>
            </Box>
            <Typography variant="textSm" color="grayscale.500" sx={{ display: "block" }}>
              Please ensure all details are correct before proceeding. Once a beneficiary is added, some information cannot be changed and you may need to create a new beneficiary.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xxs: "column", sm: "row" },
              justifyContent: "flex-end",
              width: { xxs: "100%", sm: "auto" },
              gap: 2,
              mt: "16px",
              ml: { xs: 0, lg: "calc(400px + 32px)" },
            }}
          >
            <Button
              variant="outlined"
              onClick={onBack}
              sx={{
                width: { xxs: "100%", sm: "auto" },
                minWidth: { xxs: "100%", sm: 120 },
                borderColor: "grey.300",
                color: "text.primary",
              }}
            >
              Cancel
            </Button>

            <Button
              onClick={onNext}
              variant="contained"
              disabled={isSubmitting}
              sx={{
                width: { xxs: "100%", sm: "auto" },
                minWidth: { xxs: "100%", sm: 120 },
              }}
            >
              {isSubmitting ? "Adding..." : "Confirm & Add Beneficiary"}
            </Button>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};

export default Confirmation;
