"use client";

import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import Image from "next/image";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  FormProvider,
  RHFTextField,
  RhfSelect,
  RhfDatePicker,
  CustomLoadingButton,
  CustomLabel,
  SearchableSelect,
} from "@root/components";
import {
  InvoiceIcon1,
  InvoiceIcon2,
  InvoiceIcon3,
  InvoiceIcon4,
  InvoiceIcon5,
} from "@root/images";
import { Button } from "@mui/material";
import useCreateInvoice from "./use-create-invoice";
import type { CreateInvoiceFormValues, CreateInvoiceProps } from "./create-invoice.interface";
import {
  INVOICE_TYPE_OPTIONS,
  PARTNER_BANK_OPTIONS,
  CURRENCY_OPTIONS,
  MOCK_CLIENTS,
} from "./create-invoice.data";

const CreateInvoice: React.FC<CreateInvoiceProps> = ({
  invoiceId,
  onSuccess,
  onCancel,
}) => {
  const {
    methods,
    clientDetails,
    isLoading,
    handleEmailBlur,
    handleClientSelection,
    handleCancel,
    handleSubmit,
    isEditMode,
  } = useCreateInvoice({ invoiceId, onSuccess });

  const onSubmit = (data: CreateInvoiceFormValues) => {
    handleSubmit(data);
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        borderRadius: "25px",
        padding: { xs: "16px", sm: "20px", md: "24px" },
        bgcolor: "#FFFFFF",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "auto 1fr" },
        gap: { xs: "16px", md: "24px" },
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* Left Side - Typography */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gridColumn: { xs: "1", md: "1" },
        }}
      >
        <Typography
          variant="XLBold"
          color="grayscale.800"
          sx={{ mr: { xs: 0, md: "15px" } }}
        >
          {isEditMode ? "Edit Invoice" : "Create Invoice"}
        </Typography>
        <Typography
          variant="body1"
          color="grayscale.500"
          sx={{ ml: { xs: 0, md: "10px" } }}
        >
          Your simple and secure way to send money anytime.
        </Typography>
      </Box>

      {/* Right Side - Form */}
      <Box
        sx={{
          gridColumn: { xs: "1", md: "2" },
          minWidth: 0,
          width: "100%",
          overflow: "hidden",
        }}
      >
        <FormProvider
          methods={methods}
          onSubmit={methods.handleSubmit(onSubmit as any)}
        >
          <Stack spacing="16px">
            {/* Client Email Section */}
            <Box>
              <SearchableSelect
                name="clientEmail"
                label="Client Email"
                required
                placeholder="Select client"
                options={MOCK_CLIENTS}
                getOptionLabel={(option) => option?.fullName || ""}
                isOptionEqualToValue={(option, value) =>
                  option?.id === value?.id
                }
                onChangeHandler={(event, newValue, onChange) => {
                  handleClientSelection(newValue);
                  onChange(newValue);
                }}
                renderOption={(props, option) => {
                  const { key, ...otherProps } = props;
                  return (
                    <Box component="li" key={key} {...otherProps}>
                      <Box>
                        <Typography variant="body1" color="grayscale.800">
                          {option.fullName}
                        </Typography>
                        <Typography variant="body2" color="grayscale.500">
                          {option.email}
                        </Typography>
                      </Box>
                    </Box>
                  );
                }}
              />
              {clientDetails && (
                <Box
                  sx={{
                    mt: 2,
                    width: "100%",
                    borderRadius: "12px",
                    padding: { xs: "16px", sm: "20px", md: "24px" },
                    border: "1px solid",
                    borderColor: "grayscale.200",
                    bgcolor: "grayscale.50",
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(auto-fill, minmax(200px, 1fr))",
                      md: "repeat(auto-fill, minmax(200px, 1fr))",
                      lg: "repeat(auto-fill, minmax(200px,   1fr))",
                    },
                    gap: 2,
                    alignItems: "center",
                    boxSizing: "border-box",
                    overflow: "hidden",
                  }}
                >
                  {/* Full Name Section */}
                  <Box
                    sx={{
                      borderRight: {
                        xs: "none",
                        sm: "1px solid",
                        md: "1px solid",
                        lg: "1px solid",
                      },
                      borderColor: {
                        sm: "grayscale.200",
                        md: "grayscale.200",
                        lg: "grayscale.200",
                      },
                      pr: { xs: 0, sm: 2, md: 3, lg: 3 },
                      pb: { xs: "16px", sm: 0, md: 0, lg: 0 },
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          bgcolor: "#E7E9EB",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={InvoiceIcon1}
                          alt="Full Name"
                          width={20}
                          height={20}
                          style={{ objectFit: "contain" }}
                        />
                      </Box>
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography
                          variant="textXs"
                          color="grayscale.500"
                          display="block"
                        >
                          Full Name
                        </Typography>
                        <Typography
                          variant="textMdMedium"
                          color="grayscale.900"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {clientDetails.fullName}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>

                  {/* Email Section */}
                  <Box
                    sx={{
                      borderRight: {
                        xs: "none",
                        sm: "none",
                        md: "1px solid",
                        lg: "1px solid",
                      },
                      borderColor: { md: "grayscale.200", lg: "grayscale.200" },
                      pr: { xs: 0, sm: 0, md: 3, lg: 3 },
                      pb: { xs: "16px", sm: 0, md: 0, lg: 0 },
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          bgcolor: "#E7E9EB",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={InvoiceIcon2}
                          alt="Email"
                          width={20}
                          height={20}
                          style={{ objectFit: "contain" }}
                        />
                      </Box>
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography
                          variant="textXs"
                          color="grayscale.500"
                          display="block"
                        >
                          Email
                        </Typography>
                        <Typography
                          variant="textMdMedium"
                          color="grayscale.900"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {clientDetails.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>

                  {/* Account Type Section */}
                  <Box
                    sx={{
                      borderRight: {
                        xs: "none",
                        sm: "1px solid",
                        md: "none",
                        lg: "1px solid",
                      },
                      borderColor: { sm: "grayscale.200", lg: "grayscale.200" },
                      pr: { xs: 0, sm: 2, md: 0, lg: 3 },
                      pb: { xs: "16px", sm: 0, md: 0, lg: 0 },
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          bgcolor: "#E7E9EB",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={InvoiceIcon3}
                          alt="Account Type"
                          width={20}
                          height={20}
                          style={{ objectFit: "contain" }}
                        />
                      </Box>
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography
                          variant="textXs"
                          color="grayscale.500"
                          display="block"
                        >
                          Account Type
                        </Typography>
                        <Typography
                          variant="textMdMedium"
                          color="grayscale.900"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {clientDetails.accountType}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>

                  {/* Country Section */}
                  <Box
                    sx={{
                      borderRight: {
                        xs: "none",
                        sm: "none",
                        md: "1px solid",
                        lg: "1px solid",
                      },
                      borderColor: { md: "grayscale.200", lg: "grayscale.200" },
                      pr: { xs: 0, sm: 0, md: 3, lg: 3 },
                      pb: { xs: "16px", sm: 0, md: 0, lg: 0 },
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          bgcolor: "#E7E9EB",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={InvoiceIcon4}
                          alt="Country"
                          width={20}
                          height={20}
                          style={{ objectFit: "contain" }}
                        />
                      </Box>
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography
                          variant="textXs"
                          color="grayscale.500"
                          display="block"
                        >
                          Country
                        </Typography>
                        <Typography
                          variant="textMdMedium"
                          color="grayscale.900"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {clientDetails.country}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>

                  {/* Address Section */}
                  <Box sx={{}}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          bgcolor: "#E7E9EB",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={InvoiceIcon5}
                          alt="Address"
                          width={20}
                          height={20}
                          style={{ objectFit: "contain" }}
                        />
                      </Box>
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography
                          variant="textXs"
                          color="grayscale.500"
                          display="block"
                        >
                          Address
                        </Typography>
                        <Typography
                          variant="textMdMedium"
                          color="grayscale.900"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {clientDetails.address}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>
                </Box>
              )}{" "}
              {/* Client Details Card */}
            </Box>

            {/* Invoice Details Section */}
            <Box>
              {/* Row 1: Invoice Type and Currency */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                  gap: "16px",
                  mb: "16px",
                  width: "100%",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    width: "100%",
                  }}
                >
                  <CustomLabel label="Invoice Type" required />
                  <SearchableSelect
                    name="invoiceType"
                    placeholder="Select"
                    options={INVOICE_TYPE_OPTIONS}
                    disabled={isEditMode}
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    width: "100%",
                  }}
                >
                  <CustomLabel label="Currency" required />
                  <SearchableSelect
                    name="currency"
                    placeholder="Select"
                    options={CURRENCY_OPTIONS}
                    disabled={isEditMode}
                  />
                </Box>
              </Box>

              {/* Row 2: Partner Bank and Amount */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                  gap: "16px",
                  mb: "16px",
                  width: "100%",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    width: "100%",
                  }}
                >
                  <CustomLabel label="Partner Bank" required />
                  <SearchableSelect
                    name="partnerBank"
                    placeholder="Select"
                    options={PARTNER_BANK_OPTIONS}
                    disabled={isEditMode}
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    width: "100%",
                  }}
                >
                  <CustomLabel label="Amount" required />
                  <RHFTextField
                    name="amount"
                    type="number"
                    placeholder="Enter amount"
                  />
                </Box>
              </Box>

              {/* Row 3: Due Date and Reference Number */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                  gap: "16px",
                  width: "100%",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    width: "100%",
                  }}
                >
                  <RhfDatePicker
                    name="dueDate"
                    label="Due Date"
                    required
                    fullWidth
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    width: "100%",
                  }}
                >
                  <CustomLabel label="Reference Number" />
                  <RHFTextField
                    name="referenceNumber"
                    placeholder="Enter reference number"
                  />
                </Box>
              </Box>
            </Box>

            {/* Email Message Section */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                width: "100%",
              }}
            >
              <Typography variant="textSmMedium" color="grayscale.700">
                Email Message
                <Typography color="error.main" component="span">
                  {" "}
                  *
                </Typography>
              </Typography>
              <RHFTextField
                name="emailMessage"
                placeholder="Write your message here..."
                multiline
                rows={6}
                fullWidth
              />
            </Box>

            {/* Description Section */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                width: "100%",
              }}
            >
              <Typography variant="textSmMedium" color="grayscale.700">
                Description
                <Typography color="error.main" component="span">
                  {" "}
                  *
                </Typography>
              </Typography>
              <RHFTextField
                name="description"
                placeholder="Enter description"
                multiline
                rows={6}
                fullWidth
              />
            </Box>

            {/* Action Buttons */}
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", sm: "flex-end" },
                gap: 2,
                pt: 2,
                width: "100%",
              }}
            >
              <Button
                variant="outlined"
                onClick={handleCancel}
                disabled={isLoading}
                sx={{
                  minWidth: 120,
                  textTransform: "none",
                }}
              >
                Cancel
              </Button>
              <CustomLoadingButton
                type="submit"
                variant="contained"
                disabled={isLoading}
                loading={isLoading}
                customStyles={{
                  minWidth: 150,
                  textTransform: "none",
                  bgcolor: "grayscale.900",
                  "&:hover": {
                    bgcolor: "grayscale.800",
                  },
                }}
              >
                {isEditMode ? "Update Invoice" : "Create Invoice"}
              </CustomLoadingButton>
            </Box>
          </Stack>
        </FormProvider>
      </Box>
    </Box>
  );
};

export default CreateInvoice;
