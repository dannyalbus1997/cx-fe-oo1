"use client";
import React from "react";
import {
  Box,
  Typography,
  Grid,
  Chip,
  Stack,
  IconButton,
  InputAdornment,
  LinearProgress,
  TextField,
} from "@mui/material";
import { motion } from "framer-motion";
import { Controller } from "react-hook-form";
import { SnackbarProvider } from "notistack";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  SingleSearchableSelectField,
  Button,
  CustomModal,
  UploadFolderIcon,
  FormProvider,
} from "@root/components";
import { RHFTextField } from "@root/components/rhf";
import CommonCard from "@root/components/cards/custom-card/common-card/CommonCard";
import { useCurrencyExchange } from "./use-currency-exchange";
import {
  accountOptions,
  beneficiaryOptions,
  purposeOptions,
  sourceOptions,
} from "./currency-exchange.data";
import AddIcon from "@mui/icons-material/Add";
import LiveRateIcon from "@root/components/icons/LiveRateIcon";
import LiveIcon from "@root/components/icons/LiveIcon";
import TransactionIcon from "@root/components/icons/TransactionIcon";
import UploadIcon from "@root/components/icons/UploadIcon";
import DeleteUploadIcon from "@root/components/icons/DeleteUploadIcon";
import UploadImageIcon from "@root/components/icons/UploadImageIcon";
import { paths } from "@root/path";

export default function CurrencyExchange() {
  const {
    methods,
    amount,
    exchangeRate,
    fromCurrency,
    toCurrency,
    handleIncrement,
    handleDecrement,
    calculateReceiveAmount,
    handleFormSubmit,
    handleAccountChange,
    handleBeneficiaryChange,
    handlePurposeChange,
    handleSourceOfFundsChange,
    isUploadModalOpen,
    uploadedFile,
    uploadProgress,
    isDragging,
    handleOpenModal,
    handleCloseModal,
    handleFileChange,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleRemoveFile,
    getFileFormat,
    formatFileSize,
    isOtpModalOpen,
    otp,
    handleOtpChange,
    handleOtpKeyDown,
    handleOtpPaste,
    handleCloseOtpModal,
    handleVerifyOtp,
    router,
  } = useCurrencyExchange();

  return (
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
    >
      <FormProvider methods={methods} onSubmit={handleFormSubmit}>
        <Box sx={{ py: 3, bgcolor: "background.default", minHeight: "100vh" }}>
          <Grid container spacing={1}>
            {/* Left Panel - Form */}
            <Grid
              item
              xs={12}
              md={8}
              component={motion.div}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              sx={{
                borderRadius: "16px",
                bgcolor: "white",
                paddingLeft: "0px !important",
                paddingTop: "0px !important",
              }}
            >
              <Box sx={{ p: 2 }}>
                <Typography
                  variant="textLgBold"
                  sx={{ mb: 0.5 }}
                  color="primary.light"
                >
                  Create Exchange
                </Typography>
                <br />
                <Typography variant="textMd" sx={{ color: "#6C7278" }}>
                  Complete the form to process your currency exchange
                </Typography>

                {/* Section 1: From */}
                <Box
                  sx={{
                    mt: 2,
                    mb: 3,
                    pt: 2,
                    borderTop: (theme) =>
                      `1px solid ${theme.palette.grayscale[300]}`,
                  }}
                >
                  <Typography
                    variant="textSmMedium"
                    sx={{
                      mb: 2,
                      fontWeight: 600,
                      color: "grayscale.500",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        color: "white",
                        borderRadius: "50%",
                        bgcolor: (theme) => theme.palette.primary[800],
                        width: "24px",
                        height: "24px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      1
                    </Box>{" "}
                    From
                  </Typography>
                  <Box sx={{ mb: 2, mt: 2 }}>
                    <Controller
                      name="account"
                      control={methods.control}
                      render={({ field, fieldState: { error } }) => (
                        <SingleSearchableSelectField
                          name="account"
                          label="Select Account"
                          placeholder="Choose your account"
                          options={accountOptions}
                          required
                          error={error}
                          value={
                            field.value
                              ? accountOptions.find(
                                  (opt) => opt._id === field.value,
                                ) || null
                              : null
                          }
                          onChangeHandler={({ newValue }: any) => {
                            handleAccountChange(newValue);
                            field.onChange(newValue?._id || "");
                          }}
                          onBlurHandler={field.onBlur}
                          size="small"
                        />
                      )}
                    />
                  </Box>
                  <Box>
                    <RHFTextField
                      name="amount"
                      label="Enter amount to Exchange"
                      type="number"
                      placeholder="0.00"
                      required
                      size="small"
                      slotProps={{
                        input: {
                          endAdornment: (
                            <InputAdornment position="end">
                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 0.5,
                                }}
                              >
                                <IconButton
                                  size="small"
                                  onClick={handleIncrement}
                                  sx={{
                                    height: "16px",
                                    width: "16px",
                                    p: 0,
                                    minWidth: "16px",
                                  }}
                                >
                                  <KeyboardArrowUpIcon
                                    sx={{ fontSize: "14px" }}
                                  />
                                </IconButton>
                                <IconButton
                                  size="small"
                                  onClick={handleDecrement}
                                  sx={{
                                    height: "16px",
                                    width: "16px",
                                    p: 0,
                                    minWidth: "16px",
                                  }}
                                >
                                  <KeyboardArrowDownIcon
                                    sx={{ fontSize: "14px" }}
                                  />
                                </IconButton>
                              </Box>
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  </Box>
                </Box>

                {/* Section 2: To */}
                <Box sx={{ mb: 2 }}>
                  <Typography
                    variant="textSmMedium"
                    sx={{
                      mb: 2,
                      fontWeight: 600,
                      color: "grayscale.500",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        color: "white",
                        borderRadius: "50%",
                        bgcolor: (theme) => theme.palette.primary[800],
                        width: "24px",
                        height: "24px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      2
                    </Box>{" "}
                    To
                  </Typography>
                  <Box sx={{ mb: 2, mt: 2 }}>
                    <Controller
                      name="beneficiary"
                      control={methods.control}
                      render={({ field, fieldState: { error } }) => (
                        <SingleSearchableSelectField
                          name="beneficiary"
                          label="Select Beneficiary"
                          placeholder="Choose beneficiary"
                          options={beneficiaryOptions}
                          required
                          error={error}
                          value={
                            field.value
                              ? beneficiaryOptions.find(
                                  (opt) => opt._id === field.value,
                                ) || null
                              : null
                          }
                          onChangeHandler={({ newValue }: any) => {
                            handleBeneficiaryChange(newValue);
                            field.onChange(newValue?._id || "");
                          }}
                          onBlurHandler={field.onBlur}
                          size="small"
                        />
                      )}
                    />
                  </Box>
                  <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Button
                      variant="outlined"
                      startIcon={<AddIcon width="16px" height="16px" />}
                      sx={{ textTransform: "none" }}
                      onClick={() => {
                        router.push(paths.beneficiary.add);
                      }}
                    >
                      Add Beneficiary
                    </Button>
                  </Box>
                </Box>

                {/* Transaction Result */}
                <Box
                  sx={{
                    bgcolor: "success.50",
                    border: (theme) =>
                      `1px solid ${theme.palette.success[200]}`,
                    borderRadius: "10px",
                    p: 2,
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="textSmMedium"
                    sx={{ mb: 0.5, color: "grayscale.500" }}
                  >
                    You will receive
                  </Typography>
                  <br />
                  <Typography
                    variant="xlBold"
                    sx={{ fontWeight: 700, color: "success.600" }}
                  >
                    {calculateReceiveAmount()}
                  </Typography>
                  <br />
                  <Typography
                    variant="textSmMedium"
                    sx={{ mb: 0.5, color: "grayscale.500" }}
                  >
                    {" "}
                    {toCurrency}
                  </Typography>
                </Box>

                {/* Section 3: Additional Information */}
                <Box sx={{ mb: 2 }}>
                  <Typography
                    variant="textSmMedium"
                    sx={{
                      mb: 2,
                      fontWeight: 600,
                      color: "grayscale.500",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        color: "white",
                        borderRadius: "50%",
                        bgcolor: (theme) => theme.palette.primary[800],
                        width: "24px",
                        height: "24px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      3
                    </Box>{" "}
                    Additional Information
                  </Typography>
                  <Box sx={{ mb: 1, mt: 1 }}>
                    <Controller
                      name="purpose"
                      control={methods.control}
                      render={({ field, fieldState: { error } }) => (
                        <SingleSearchableSelectField
                          name="purpose"
                          label="Purpose of Transfer"
                          placeholder="Select"
                          options={purposeOptions}
                          required
                          error={error}
                          value={
                            field.value
                              ? purposeOptions.find(
                                  (opt) => opt._id === field.value,
                                ) || null
                              : null
                          }
                          onChangeHandler={({ newValue }: any) => {
                            handlePurposeChange(newValue);
                            field.onChange(newValue?._id || "");
                          }}
                          onBlurHandler={field.onBlur}
                          size="small"
                        />
                      )}
                    />
                  </Box>
                  <Box sx={{ mb: 1 }}>
                    <Controller
                      name="sourceOfFunds"
                      control={methods.control}
                      render={({ field, fieldState: { error } }) => (
                        <SingleSearchableSelectField
                          name="sourceOfFunds"
                          label="Source of Funds"
                          placeholder="Select"
                          options={sourceOptions}
                          required
                          error={error}
                          value={
                            field.value
                              ? sourceOptions.find(
                                  (opt) => opt._id === field.value,
                                ) || null
                              : null
                          }
                          onChangeHandler={({ newValue }: any) => {
                            handleSourceOfFundsChange(newValue);
                            field.onChange(newValue?._id || "");
                          }}
                          onBlurHandler={field.onBlur}
                          size="small"
                        />
                      )}
                    />
                  </Box>
                  <Box>
                    <RHFTextField
                      name="description"
                      label="Description"
                      placeholder="Enter description"
                      multiline
                      rows={4}
                      required
                      size="small"
                    />
                  </Box>
                </Box>

                {/* Supporting Documents */}
                <Box sx={{ mb: 2 }}>
                  <Typography
                    variant="textSm"
                    sx={{ mb: 2, fontWeight: 600, color: "primary.dark" }}
                  >
                    Supporting Documents
                  </Typography>
                  <Controller
                    name="document"
                    control={methods.control}
                    render={({
                      field: { value, onChange },
                      fieldState: { error },
                    }) => {
                      const handleDocumentSubmit = () => {
                        if (uploadedFile) {
                          onChange(uploadedFile);
                          methods.trigger("document");
                          handleCloseModal();
                        }
                      };

                      return (
                        <Box>
                          <Box
                            onClick={handleOpenModal}
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              borderRadius: "8px",
                              py: 1,
                              px: 1,
                              cursor: "pointer",
                              border: error ? "1px solid" : "1px solid",
                              borderColor: error
                                ? "error.main"
                                : "grayscale.200",
                              "&:hover": {
                                bgcolor: "grayscale.200",
                              },
                            }}
                          >
                            <Typography
                              variant="textSm"
                              sx={{ color: "grayscale.700", fontWeight: 400 }}
                            >
                              Upload Document
                            </Typography>
                            <UploadImageIcon width="24px" height="24px" />
                          </Box>
                          {value && (
                            <Box
                              sx={{
                                mt: 1,
                                py: 0.5,
                                px: 1,
                                borderRadius: "8px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 1.5,
                                border: "1px solid",
                                borderColor: "grayscale.200",
                              }}
                            >
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1.5,
                                  flex: 1,
                                }}
                              >
                                <UploadIcon width="42px" height="44px" />
                                <Box sx={{ flex: 1 }}>
                                  <Typography
                                    variant="textSm"
                                    sx={{
                                      color: "grayscale.800",
                                      fontWeight: 600,
                                      mb: 0.5,
                                    }}
                                  >
                                    {(value as File)?.name ||
                                      "Document uploaded"}
                                  </Typography>
                                  <br />
                                  <Typography
                                    variant="textXs"
                                    sx={{ color: "grayscale.600" }}
                                  >
                                    File Format:{" "}
                                    {(value as File)
                                      ? getFileFormat(value as File)
                                      : "Unknown"}{" "}
                                    File Size:{" "}
                                    {(value as File)
                                      ? formatFileSize((value as File).size)
                                      : "Unknown"}
                                  </Typography>
                                </Box>
                              </Box>
                              <IconButton
                                onClick={() => {
                                  onChange(null);
                                  methods.trigger("document");
                                }}
                                sx={{
                                  color: "error.main",
                                  "&:hover": {
                                    bgcolor: "error.50",
                                  },
                                }}
                                size="small"
                              >
                                <DeleteUploadIcon width="24px" height="24px" />
                              </IconButton>
                            </Box>
                          )}
                          {error && (
                            <Typography
                              variant="caption"
                              sx={{
                                color: "error.main",
                                mt: 0.5,
                                display: "block",
                              }}
                            >
                              {error.message}
                            </Typography>
                          )}
                          {/* Upload Document Modal */}
                          <CustomModal
                            open={isUploadModalOpen}
                            onClose={handleCloseModal}
                            title="Upload Document"
                            acceptText="Submit"
                            rejectText="Cancel"
                            onAccept={handleDocumentSubmit}
                            acceptButtonProps={{ color: "primary" }}
                            acceptButtonDisabled={!uploadedFile}
                            maxWidth="sm"
                          >
                            <Box sx={{ p: 0.5 }}>
                              <Typography
                                variant="textSm"
                                sx={{
                                  mb: 1.5,
                                  fontWeight: 600,
                                  color: "grayscale.800",
                                }}
                              >
                                Attachment
                              </Typography>
                              <Box
                                component="div"
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                onClick={() => {
                                  const input =
                                    document.getElementById(
                                      "modal-file-upload",
                                    );
                                  input?.click();
                                }}
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  border: `2px dashed`,
                                  borderColor: "grayscale.300",
                                  borderRadius: "8px",
                                  p: 4,
                                  cursor: "pointer",
                                  bgcolor: isDragging
                                    ? "primary.50"
                                    : "grayscale.50",
                                  transition: "all 0.3s",
                                  minHeight: "200px",
                                }}
                              >
                                <input
                                  type="file"
                                  id="modal-file-upload"
                                  accept="application/pdf,image/jpeg,image/png,image/jpg"
                                  style={{ display: "none" }}
                                  onChange={handleFileChange}
                                />
                                <UploadFolderIcon width="48px" height="48px" />
                                <Typography
                                  variant="textSm"
                                  sx={{
                                    mt: 2,
                                    color: "grayscale.700",
                                    fontWeight: 500,
                                  }}
                                >
                                  Drag & drop files or Browse
                                </Typography>
                                <Typography
                                  variant="textXs"
                                  sx={{ mt: 1, color: "grayscale.500" }}
                                >
                                  Max size: 3MB. Supported: JPG, PNG and PDF
                                </Typography>
                              </Box>

                              {uploadedFile && (
                                <Box
                                  sx={{
                                    mt: 2,
                                    p: 1,
                                    border: "1px solid",
                                    borderColor: "grayscale.200",
                                    borderRadius: "8px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                  }}
                                >
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 1.5,
                                      flex: 1,
                                    }}
                                  >
                                    <UploadIcon width="42px" height="44px" />
                                    <Box sx={{ flex: 1 }}>
                                      <Typography
                                        variant="textSm"
                                        sx={{
                                          fontWeight: 500,
                                          color: "grayscale.800",
                                        }}
                                      >
                                        {uploadedFile.name}
                                      </Typography>
                                      <br />
                                      <Typography
                                        variant="textXs"
                                        sx={{ color: "grayscale.600", mt: 0.5 }}
                                      >
                                        File Format:{" "}
                                        {getFileFormat(uploadedFile)}
                                      </Typography>
                                      <Typography
                                        variant="textXs"
                                        sx={{ color: "grayscale.600" }}
                                      >
                                        File Size:{" "}
                                        {formatFileSize(uploadedFile.size)}
                                      </Typography>
                                      {uploadProgress > 0 &&
                                        uploadProgress < 100 && (
                                          <LinearProgress
                                            variant="determinate"
                                            value={uploadProgress}
                                            sx={{
                                              mt: 1,
                                              height: 6,
                                              borderRadius: 1,
                                            }}
                                          />
                                        )}
                                    </Box>
                                  </Box>
                                  <IconButton
                                    onClick={handleRemoveFile}
                                    sx={{ color: "error.main" }}
                                    size="small"
                                  >
                                    <DeleteUploadIcon
                                      width="24px"
                                      height="24px"
                                    />
                                  </IconButton>
                                </Box>
                              )}
                            </Box>
                          </CustomModal>
                        </Box>
                      );
                    }}
                  />
                </Box>

                {/* OTP Verification Modal */}
                <CustomModal
                  open={isOtpModalOpen}
                  onClose={handleCloseOtpModal}
                  title="Verify Transfer"
                  acceptText="Verify OTP"
                  rejectText="Cancel"
                  onAccept={handleVerifyOtp}
                  acceptButtonProps={{ color: "primary" }}
                  acceptButtonDisabled={otp.join("").length !== 6}
                  maxWidth="sm"
                >
                  <Box sx={{ p: 2, textAlign: "center" }}>
                    <Typography
                      variant="textLgBold"
                      sx={{ mb: 1, fontWeight: 700, color: "grayscale.800" }}
                    >
                      Verify
                    </Typography>
                    <br />
                    <Typography
                      variant="textSm"
                      sx={{ mb: 3, color: "grayscale.600" }}
                    >
                      Enter OTP from your email.
                    </Typography>

                    {/* OTP Input Fields */}
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1.5,
                        justifyContent: "center",
                        mb: 2,
                        mt: 2,
                      }}
                      onPaste={handleOtpPaste}
                    >
                      {otp.map((digit, index) => (
                        <TextField
                          key={index}
                          id={`otp-input-${index}`}
                          value={digit}
                          onChange={(e) =>
                            handleOtpChange(index, e.target.value)
                          }
                          onKeyDown={(
                            e: React.KeyboardEvent<HTMLInputElement>,
                          ) => handleOtpKeyDown(index, e)}
                          inputProps={{
                            maxLength: 1,
                            style: {
                              textAlign: "center",
                              fontSize: "24px",
                              fontWeight: 600,
                              padding: "12px",
                            },
                          }}
                          sx={{
                            width: "56px",
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "8px",
                              "& fieldset": {
                                borderColor: "grayscale.300",
                              },
                              "&:hover fieldset": {
                                borderColor: "grayscale.400",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "primary.main",
                                borderWidth: "2px",
                              },
                            },
                            "& .MuiInputBase-input": {
                              textAlign: "center",
                            },
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                </CustomModal>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  sx={{
                    bgcolor: "grayscale.900",
                    color: "white",
                    "&:hover": {
                      bgcolor: "grayscale.800",
                    },
                    textTransform: "none",
                    py: 1.5,
                  }}
                >
                  Complete Exchange
                </Button>
              </Box>
            </Grid>

            {/* Right Panel - Information Cards */}
            <Grid
              item
              xs={12}
              md={4}
              component={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              sx={{
                paddingLeft: "20px !important",
                paddingTop: "0px !important",
              }}
            >
              <Stack spacing={2}>
                {/* Live Rate Card */}
                <CommonCard
                  customStyles={{
                    position: "relative",
                    p: 2,
                    borderRadius: "12px",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      mb: 2,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <LiveRateIcon width="48px" height="48px" />
                      <Typography
                        variant="textLgBold"
                        sx={{ fontWeight: 600, color: "primary.light" }}
                      >
                        Live Rate
                      </Typography>
                    </Box>
                    <Chip
                      label="Live"
                      size="small"
                      sx={{
                        bgcolor: "success.100",
                        color: "success.600",
                        fontSize: "14px",
                        height: "32px",
                        borderRadius: "4px",
                        padding: "0 10px",
                      }}
                      icon={<LiveIcon width="20px" height="20px" />}
                    />
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "grayscale.100",
                      borderRadius: "8px",
                      p: 2,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        mx: 2,
                      }}
                    >
                      <Typography
                        variant="xlBold"
                        sx={{ fontWeight: 600, color: "primary.light" }}
                      >
                        1
                      </Typography>
                      <Typography
                        variant="textSmMedium"
                        sx={{ color: "grayscale.500", mt: 0.3 }}
                      >
                        {fromCurrency}
                      </Typography>
                    </Box>
                    <Typography
                      variant="textSmMedium"
                      sx={{ fontWeight: 600, mx: 2, color: "black" }}
                    >
                      =
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        mx: 2,
                      }}
                    >
                      <Typography
                        variant="xlBold"
                        sx={{ fontWeight: 600, color: "primary.light" }}
                      >
                        {exchangeRate.toFixed(2)}
                      </Typography>
                      <Typography
                        variant="textSmMedium"
                        sx={{ color: "grayscale.500", mt: 0.3 }}
                      >
                        {toCurrency}
                      </Typography>
                    </Box>
                  </Box>
                </CommonCard>

                {/* Transaction Summary Card */}
                <CommonCard
                  customStyles={{
                    p: 2.5,
                    borderRadius: "12px",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 2,
                    }}
                  >
                    <TransactionIcon
                      width="48px"
                      height="48px"
                      fill="#ECEBFE"
                    />
                    <Typography
                      variant="textLgBold"
                      sx={{ color: "primary.light" }}
                    >
                      Transaction Summary
                    </Typography>
                  </Box>
                  <Stack spacing={1.5}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <Typography variant="textMd" color="primary.light">
                        Exchange Amount
                      </Typography>
                      <Typography variant="textMd" sx={{ color: "#6C7278" }}>
                        {amount || "0.00"} {fromCurrency}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <Typography variant="textMd" color="primary.light">
                        Transaction Fee
                      </Typography>
                      <Typography variant="textMd" sx={{ color: "#6C7278" }}>
                        0.00 {fromCurrency}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        borderTop: (theme) =>
                          `1px solid ${theme.palette.grayscale[300]}`,
                        pt: 1.5,
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="textMd" color="primary.light">
                        You Receive
                      </Typography>
                      <Typography
                        variant="xlBold"
                        sx={{
                          fontWeight: 700,
                          color: "primary.light",
                          textAlign: "right",
                        }}
                      >
                        {calculateReceiveAmount()} <br />{" "}
                        <span
                          style={{
                            fontSize: "16px",
                            fontWeight: 400,
                            color: "#6C7278",
                          }}
                        >
                          {toCurrency}{" "}
                        </span>
                      </Typography>
                    </Box>
                  </Stack>
                </CommonCard>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </FormProvider>
    </SnackbarProvider>
  );
}
