"use client";

import React from "react";
import {
  BoxLayout,
  CustomTypography,
  Button,
  ContainerGridLayout,
  ItemGridLayout,
} from "@root/components";
import { Divider, Typography, useTheme } from "@mui/material";
import { INVOICE_VIEW_DATA } from "./invoices-view.data";
import DownloadIcon from "@root/assets/common/download-icon";

const InvoicesView = () => {
  const {
    invoiceNumber,
    issuedOn,
    reference,
    billedTo,
    description,
    dueDate,
    summary,
    company,
    paymentInstructions,
    registeredOffice,
  } = INVOICE_VIEW_DATA;

  const theme = useTheme();

  return (
    <BoxLayout
      customStyles={{
        backgroundColor: "background.default",
        minHeight: "100vh",
        padding: { xs: "16px", sm: "24px", md: "32px" },
        width: "100%",
      }}
    >
      <BoxLayout
        customStyles={{
          backgroundColor: "common.white",
          borderRadius: "8px",
          padding: { xs: "20px", sm: "32px" },
          width: "100%",
        }}
      >
        <ContainerGridLayout
          spacing={2}
          customStyles={{
            backgroundColor: "#F2F5F9",
            borderRadius: "8px",
            padding: { xs: "16px", sm: "24px" },
            marginBottom: "24px",
          }}
        >
          <ItemGridLayout xs={12} md={6}>
            <CustomTypography
              variant="textLgBold"
              fontSize="20px"
              color="#121722"
            >
              Invoice
            </CustomTypography>
            <CustomTypography
              variant="textSmMedium"
              color="grayscale.400"
              customStyles={{ marginTop: "24px", marginBottom: "8px" }}
            >
              Billed To:
            </CustomTypography>
            <CustomTypography
              variant="textMdBold"
              color="grayscale.800"
              customStyles={{ marginBottom: "4px" }}
            >
              {billedTo.name}
            </CustomTypography>
            <CustomTypography
              variant="textSm"
              color="grayscale.900"
              customStyles={{ fontSize: "10px", lineHeight: "20px" }}
            >
              {billedTo.address}
            </CustomTypography>
          </ItemGridLayout>
          <ItemGridLayout xs={12} md={6}>
            <BoxLayout
              customStyles={{
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "flex-start", md: "flex-end" },
                gap: "8px",
              }}
            >
              <CustomTypography
                variant="textMdMedium"
                fontSize="12px"
                color="grayscale.400"
              >
                Invoice No.
              </CustomTypography>
              <Typography variant="textMdBold" color="grayscale.900">
                {invoiceNumber}
              </Typography>
              <CustomTypography
                variant="textSm"
                fontSize="12px"
                color="grayscale.400"
              >
                Issued on:
              </CustomTypography>
              <Typography variant="textMdBold" fontSize="14px" color="#121722">
                {issuedOn}
              </Typography>
              <CustomTypography variant="textSm" color="grayscale.400">
                Reference:
              </CustomTypography>
              <Typography variant="textMdBold" color="grayscale.900">
                {reference}
              </Typography>
            </BoxLayout>
          </ItemGridLayout>
        </ContainerGridLayout>

        {/* <Divider sx={{ marginBottom: "24px", borderColor: "#121722" }} /> */}

        <BoxLayout customStyles={{ marginBottom: "24px" }}>
          {/* Header Row */}
          <BoxLayout
            customStyles={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: "12px",
              borderBottom: "1px solid",
              borderColor: "grayscale.200",
              marginBottom: "0px",
            }}
          >
            <CustomTypography
              variant="textSmMedium"
              fontWeight="700"
              fontSize="14px"
              color="#121722"
            >
              Description
            </CustomTypography>
            <CustomTypography
              variant="textSmMedium"
              fontWeight="700"
              fontSize="14px"
              color="#121722"
            >
              Total
            </CustomTypography>
          </BoxLayout>
          {/* Items Row */}
          {description.items.map((item, index) => (
            <BoxLayout
              key={index}
              customStyles={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: "12px",
                paddingTop: "12px",
              }}
            >
              <CustomTypography variant="textSm" color="grayscale.800">
                {item.name}
              </CustomTypography>
              <CustomTypography variant="textSm" color="grayscale.800">
                {item.amount}
              </CustomTypography>
            </BoxLayout>
          ))}
        </BoxLayout>

        <ContainerGridLayout
          spacing={2}
          customStyles={{
            marginTop: { xs: "32px", sm: "36px", md: "42px", lg: "42px" },
            marginBottom: { xs: "32px", sm: "40px", md: "48px", lg: "48px" },
          }}
        >
          {/* Left Side - Divider and Due Date */}
          <ItemGridLayout xs={12} sm={12} md={12} lg={7} xl={8}>
            <BoxLayout
              customStyles={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Divider
                sx={{
                  marginBottom: "10px",
                  borderColor: "grayscale.200",
                }}
              />
              <CustomTypography
                variant="textSm"
                color="grayscale.600"
                customStyles={{
                  fontSize: { xs: "12px", sm: "13px", md: "14px", lg: "14px" },
                }}
              >
                Due Date: {dueDate}
              </CustomTypography>
            </BoxLayout>
          </ItemGridLayout>

          {/* Right Side - Payment Summary */}
          <ItemGridLayout xs={12} sm={12} md={12} lg={5} xl={4}>
            <BoxLayout
              customStyles={{
                backgroundColor: "#F2F5F9",
                borderRadius: "8px",
                padding: {
                  xs: "16px",
                  sm: "16px 20px",
                  md: "16px 24px",
                  lg: "16px 24px",
                },
              }}
            >
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <CustomTypography
                  variant="textSm"
                  color="grayscale.700"
                  customStyles={{
                    fontSize: {
                      xs: "13px",
                      sm: "13px",
                      md: "14px",
                      lg: "14px",
                    },
                  }}
                >
                  Subtotal
                </CustomTypography>
                <CustomTypography
                  variant="textSm"
                  color="grayscale.800"
                  customStyles={{
                    fontSize: {
                      xs: "13px",
                      sm: "13px",
                      md: "14px",
                      lg: "14px",
                    },
                  }}
                >
                  {summary.subtotal}
                </CustomTypography>
              </BoxLayout>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <CustomTypography
                  variant="textMdBold"
                  color="grayscale.900"
                  customStyles={{
                    fontSize: {
                      xs: "14px",
                      sm: "15px",
                      md: "16px",
                      lg: "16px",
                    },
                  }}
                >
                  Total ({summary.currency})
                </CustomTypography>
                <CustomTypography
                  variant="textMdBold"
                  color="grayscale.900"
                  customStyles={{
                    fontSize: {
                      xs: "14px",
                      sm: "15px",
                      md: "16px",
                      lg: "16px",
                    },
                  }}
                >
                  {summary.total}
                </CustomTypography>
              </BoxLayout>
            </BoxLayout>
          </ItemGridLayout>
        </ContainerGridLayout>

        {/* Bottom Section - Three Columns */}
        <BoxLayout
          customStyles={{
            display: "flex",
            justifyContent: "center",
            marginBottom: { xs: "32px", sm: "40px", md: "48px" },
          }}
        >
          <ContainerGridLayout
            spacing={{ xs: 2, sm: 2, md: 2 }}
            customStyles={{
              width: "100%",
              maxWidth: "1200px",
              margin: "0 auto",
            }}
          >
            {/* Company Information */}
            <ItemGridLayout xs={12} sm={12} md={12} lg={12} xl={2.5}>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  borderRight: {
                    xs: "none",
                    sm: "none",
                    md: "none",
                    lg: "none",
                    xl: `1px solid ${theme.palette.grayscale[200]}`,
                  },
                  borderColor: "grayscale.200",
                  paddingRight: {
                    xs: "0px",
                    sm: "0px",
                    md: "0px",
                    lg: "0px",
                    xl: "16px",
                  },
                  marginBottom: {
                    xs: "24px",
                    sm: "24px",
                    md: "24px",
                    lg: "24px",
                    xl: "0px",
                  },
                }}
              >
                <BoxLayout
                  customStyles={{
                    width: { xs: "72px", sm: "80px", md: "85px", lg: "92px" },
                    height: { xs: "72px", sm: "80px", md: "85px", lg: "92px" },
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={
                      typeof company.logo === "string"
                        ? company.logo
                        : company.logo.src
                    }
                    alt={company.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </BoxLayout>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                  }}
                >
                  <CustomTypography
                    variant="textMdBold"
                    color="#121722"
                    customStyles={{
                      marginBottom: "8px",
                      fontSize: {
                        xs: "13px",
                        sm: "13px",
                        md: "14px",
                        lg: "14px",
                      },
                      fontWeight: 700,
                    }}
                  >
                    {company.name}
                  </CustomTypography>
                  <CustomTypography
                    variant="textSm"
                    color="#121722"
                    customStyles={{
                      lineHeight: "20px",
                      marginBottom: "4px",
                      fontSize: {
                        xs: "11px",
                        sm: "11px",
                        md: "12px",
                        lg: "12px",
                      },
                      fontWeight: 400,
                    }}
                  >
                    {company.address}
                  </CustomTypography>
                  <CustomTypography
                    variant="textSm"
                    color="secondary.600"
                    customStyles={{
                      fontSize: {
                        xs: "9px",
                        sm: "9px",
                        md: "10px",
                        lg: "10px",
                      },
                      fontWeight: 400,
                    }}
                  >
                    {company.email}
                  </CustomTypography>
                </BoxLayout>
              </BoxLayout>
            </ItemGridLayout>

            {/* Payment Instructions */}
            <ItemGridLayout xs={12} sm={12} md={12} lg={12} xl={8}>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  flexDirection: "column",
                  paddingTop: "0px",
                  borderRight: {
                    xs: "none",
                    sm: "none",
                    md: "none",
                    lg: "none",
                    xl: `1px solid ${theme.palette.grayscale[200]}`,
                  },
                  borderColor: "grayscale.200",
                  paddingRight: {
                    xs: "0px",
                    sm: "0px",
                    md: "0px",
                    lg: "0px",
                    xl: "16px",
                  },
                  paddingLeft: {
                    xs: "0px",
                    sm: "0px",
                    md: "0px",
                    lg: "0px",
                    xl: "16px",
                  },
                  marginBottom: {
                    xs: "24px",
                    sm: "24px",
                    md: "24px",
                    lg: "24px",
                    xl: "0px",
                  },
                }}
              >
                <CustomTypography
                  variant="textSmMedium"
                  color="#121722"
                  customStyles={{
                    marginBottom: "12px",
                    fontSize: {
                      xs: "13px",
                      sm: "13px",
                      md: "14px",
                      lg: "14px",
                    },
                    fontWeight: 600,
                  }}
                >
                  {paymentInstructions.title}
                </CustomTypography>
                <CustomTypography
                  variant="textSm"
                  color="grayscale.600"
                  customStyles={{
                    lineHeight: "20px",
                    marginBottom: "8px",
                    fontSize: {
                      xs: "11px",
                      sm: "11px",
                      md: "12px",
                      lg: "12px",
                    },
                    fontWeight: 400,
                  }}
                >
                  {paymentInstructions.instructionText}
                </CustomTypography>
                <CustomTypography
                  variant="textSmMedium"
                  fontWeight="700"
                  color="#121722"
                  customStyles={{
                    marginBottom: "8px",
                    fontSize: {
                      xs: "12px",
                      sm: "12px",
                      md: "14px",
                      lg: "14px",
                    },
                  }}
                >
                  {paymentInstructions.accountType}
                </CustomTypography>
                <BoxLayout
                  customStyles={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0px",
                  }}
                >
                  <BoxLayout
                    customStyles={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: {
                        xs: "wrap",
                        sm: "wrap",
                        md: "wrap",
                        lg: "nowrap",
                      },
                      gap: { xs: "16px", sm: "14px", md: "12px", lg: "12px" },
                      overflow: "hidden",
                    }}
                  >
                    {paymentInstructions.bankDetails
                      .slice(1)
                      .map((detail, index) => (
                        <BoxLayout
                          key={index + 1}
                          customStyles={{
                            display: "flex",
                            flexDirection: "column",
                            marginBottom: "8px",
                            flexShrink: 0,
                            minWidth: {
                              xs: "calc(50% - 8px)",
                              sm: "calc(50% - 7px)",
                              md: "calc(33.333% - 8px)",
                              lg: "auto",
                            },
                          }}
                        >
                          <CustomTypography
                            variant="textXs"
                            color="grayscale.400"
                            customStyles={{
                              marginBottom: "4px",
                              fontSize: {
                                xs: "11px",
                                sm: "11px",
                                md: "12px",
                                lg: "12px",
                              },
                              whiteSpace: {
                                xs: "normal",
                                sm: "normal",
                                md: "normal",
                                lg: "nowrap",
                              },
                            }}
                          >
                            {detail.label}
                          </CustomTypography>
                          <CustomTypography
                            variant="textXs"
                            color="primary.main"
                            customStyles={{
                              fontSize: {
                                xs: "11px",
                                sm: "11px",
                                md: "12px",
                                lg: "12px",
                              },
                              whiteSpace: {
                                xs: "normal",
                                sm: "normal",
                                md: "normal",
                                lg: "nowrap",
                              },
                              fontWeight: 400,
                            }}
                          >
                            {detail.value}
                          </CustomTypography>
                        </BoxLayout>
                      ))}
                  </BoxLayout>
                </BoxLayout>
              </BoxLayout>
            </ItemGridLayout>

            {/* Registered Office */}
            <ItemGridLayout xs={12} sm={12} md={12} lg={12} xl={1.5}>
              <BoxLayout
                customStyles={{
                  paddingLeft: {
                    xs: "0px",
                    sm: "0px",
                    md: "0px",
                    lg: "0px",
                    xl: "16px",
                  },
                }}
              >
                <CustomTypography
                  variant="textSmMedium"
                  color="grayscale.700"
                  customStyles={{
                    marginBottom: "8px",
                    fontSize: {
                      xs: "13px",
                      sm: "13px",
                      md: "14px",
                      lg: "14px",
                    },
                  }}
                >
                  {registeredOffice.title}
                </CustomTypography>
                <CustomTypography
                  variant="textSm"
                  color="#121722"
                  customStyles={{
                    lineHeight: "20px",
                    fontSize: {
                      xs: "11px",
                      sm: "11px",
                      md: "12px",
                      lg: "12px",
                    },
                  }}
                >
                  {registeredOffice.address}
                </CustomTypography>
              </BoxLayout>
            </ItemGridLayout>
          </ContainerGridLayout>
        </BoxLayout>

        {/* Download Button */}
        <BoxLayout customStyles={{ display: "flex", justifyContent: "center" }}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "grayscale.900",
              color: "common.white",
              textTransform: "none",
              padding: "12px 24px",
              borderRadius: "10px",
              "&:hover": {
                backgroundColor: "grayscale.800",
              },
            }}
            endIcon={<DownloadIcon />}
          >
            Download
          </Button>
        </BoxLayout>
      </BoxLayout>
    </BoxLayout>
  );
};

export default InvoicesView;
