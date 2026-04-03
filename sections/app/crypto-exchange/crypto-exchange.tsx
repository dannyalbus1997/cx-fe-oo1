"use client";

import React from "react";
import { Box, Typography, Paper, Grid2, Stack } from "@mui/material";
import Image from "next/image";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CloseIcon from "@mui/icons-material/Close";
import {
  FormProvider,
  RHFTextField,
  SearchableSelect,
} from "@root/components/rhf";
import { Button, CommonTextField } from "@root/components";
import CustomModal from "@root/components/custom-modal/CustomModal";
import {
  ChartLineUp,
  BankInfoCircle,
} from "@root/images";
import { exchangeOptions, fiatAccountOptions, cryptoWalletOptions } from "./crypto-exchange.data";
import type { FiatAccount, CryptoWallet } from "./crypto-exchange.interface";
import useCryptoExchange from "./use-crypto-exchange";

function CryptoExchangeSection() {
  const {
    selectedOption,
    selectedAccount,
    selectedWallet,
    openOtpModal,
    otp,
    showSuccessMessage,
    exchangeRate,
    receivedAmount,
    purposeOptions,
    usageOptions,
    methods,
    amount,
    cryptoWallet,
    toCryptoWallet,
    handleSelectOption,
    onSubmit,
    handleOtpChange,
    handleOtpKeyDown,
    handleVerifyOtp,
    handleCloseOtpModal,
    setShowSuccessMessage,
  } = useCryptoExchange();

  const { handleSubmit } = methods;

  return (
    <Box
      sx={{
        width: "100%",
        marginTop: "16px",
      }}
    >
      {/* Success Message Banner - Popup */}
      {showSuccessMessage && (
        <Box
          sx={{
            position: "fixed",
            top: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            width: "100%",
            pointerEvents: "none",
          }}
        >
          <Box
            sx={{
              bgcolor: "success.500",
              color: "common.white",
              borderRadius: "16px",
              padding: "16px 12px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              width: "auto",
              maxWidth: "fit-content",
              pointerEvents: "auto",
              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Box
                sx={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  bgcolor: "common.white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <CheckCircleIcon
                  sx={{
                    fontSize: 16,
                    color: "success.500",
                  }}
                />
              </Box>
              <Typography
                variant="textMdMedium"
                sx={{
                  color: "common.white",
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                }}
              >
                Exchanged Successfully.
              </Typography>
            </Box>
            <CloseIcon
              sx={{
                fontSize: 20,
                color: "common.white",
                cursor: "pointer",
                flexShrink: 0,
                "&:hover": { opacity: 0.8 },
              }}
              onClick={() => setShowSuccessMessage(false)}
            />
          </Box>
        </Box>
      )}

      <Grid2 container spacing={3}>
        {/* Left Column: Exchange Details */}
        <Grid2 size={{ xs: 12, lg: 8 }}>
          <Box
            sx={{
              width: "100%",
              borderRadius: "16px",
              padding: "24px",
              backgroundColor: "common.white",
            }}
          >
            {/* Header Section */}
            <Box sx={{ mb: 3, display: "flex", flexDirection: "column" }}>
              <Typography
                variant="textLgBold"
                sx={{
                  mb: 0.5,
                  color: "grayscale.800",
                }}
              >
                Exchange Details
              </Typography>
              <Typography
                variant="textMdMedium"
                sx={{
                  color: "grayscale.600",
                }}
              >
                Fill in the details below to complete your exchange.
              </Typography>
            </Box>

            {/* Divider */}
            <Box
              sx={{
                width: "100%",
                height: "1px",
                bgcolor: "grayscale.200",
                mb: 3,
              }}
            />

            {/* Exchange Options */}
            <Grid2 container spacing={3} sx={{ mb: 4 }}>
              {exchangeOptions.map((option) => {
                const isSelected = selectedOption === option.id;
                return (
                  <Grid2 key={option.id} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Paper
                      elevation={0}
                      onClick={() => handleSelectOption(option.id)}
                      sx={{
                        width: "100%",
                        height: "88px",
                        borderRadius: "12px",
                        border: `1px solid`,
                        borderColor: isSelected
                          ? "primary.800"
                          : "grayscale.300",
                        bgcolor: "common.white",
                        pl: 0.1,
                        pr: 2,
                        py: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 0,
                        cursor: "pointer",
                        position: "relative",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          borderColor: isSelected
                            ? "primary.800"
                            : "grayscale.400",
                        },
                      }}
                    >
                      {/* Icon */}
                      <Box
                        sx={{
                          width: 120,
                          height: 120,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "flex-start",
                          flexShrink: 0,
                          ml: 0,
                        }}
                      >
                        <Image
                          src={option.icon}
                          alt={option.title}
                          width={120}
                          height={120}
                          style={{
                            objectFit: "contain",
                          }}
                        />
                      </Box>

                      {/* Text Content */}
                      <Box
                        sx={{
                          flex: 1,
                          minWidth: 0,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-start",
                          justifyContent: "center",
                          ml: -1.5,
                        }}
                      >
                        <Typography
                          variant="textMdMedium"
                          sx={{
                            color: "grayscale.800",
                            mb: option.subtitle ? 0.1 : 0,
                          }}
                        >
                          {option.title}
                        </Typography>
                        {option.subtitle && (
                          <Typography
                            variant="textSm"
                            sx={{
                              color: "grayscale.600",
                            }}
                          >
                            {option.subtitle}
                          </Typography>
                        )}
                      </Box>

                      {/* Selection Indicator */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {isSelected ? (
                          <RadioButtonCheckedIcon
                            sx={{
                              color: "primary.800",
                              fontSize: 24,
                            }}
                          />
                        ) : (
                          <RadioButtonUncheckedIcon
                            sx={{
                              color: "grayscale.300",
                              fontSize: 24,
                            }}
                          />
                        )}
                      </Box>
                    </Paper>
                  </Grid2>
                );
              })}
            </Grid2>

            {/* From Section */}
            <FormProvider methods={methods}>
              <Box sx={{ mt: 4 }}>
                {/* Section Header */}
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mb: 3 }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      bgcolor: "primary.800",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Typography
                      variant="textMdMedium"
                      sx={{
                        color: "common.white",
                      }}
                    >
                      1
                    </Typography>
                  </Box>
                  <Typography
                    variant="textLgBold"
                    sx={{
                      color: "grayscale.800",
                    }}
                  >
                    From
                  </Typography>
                </Stack>

                <Grid2 container spacing={3}>
                  {/* Conditional rendering based on selected option */}
                  {selectedOption === "sell" ||
                  selectedOption === "crypto-to-crypto" ? (
                    <>
                      {/* Select Crypto Wallet (for Sell and Crypto to Crypto) */}
                      <Grid2 size={{ xs: 12 }}>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                          }}
                        >
                          <Typography
                            variant="textMdMedium"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            Select Crypto Wallet{" "}
                            <Typography
                              component="span"
                              sx={{ color: "error.main" }}
                            >
                              *
                            </Typography>
                          </Typography>
                          <SearchableSelect
                            name="cryptoWallet"
                            label=""
                            placeholder="Choose your crypto wallet"
                            options={cryptoWalletOptions}
                            required
                            size="small"
                            getOptionLabel={(option: CryptoWallet) => {
                              if (typeof option === "string") return option;
                              return option.label;
                            }}
                            renderOption={(
                              props: any,
                              option: CryptoWallet,
                            ) => {
                              const { key, ...otherProps } = props;
                              return (
                                <Box
                                  component="li"
                                  key={key}
                                  {...otherProps}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                  }}
                                >
                                  <Box
                                    sx={{
                                      width: 32,
                                      height: 32,
                                      borderRadius: "50%",
                                      bgcolor:
                                        option.currency === "USDT"
                                          ? "success.500"
                                          : "info.500",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      flexShrink: 0,
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontSize: "14px",
                                        fontWeight: 700,
                                        color: "common.white",
                                      }}
                                    >
                                      {option.icon}
                                    </Typography>
                                  </Box>
                                  <Typography>{option.label}</Typography>
                                </Box>
                              );
                            }}
                          />
                          {selectedWallet && (
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0.5}
                              sx={{ mt: 0.5 }}
                            >
                              <InfoOutlinedIcon
                                sx={{
                                  fontSize: 16,
                                  color: "grayscale.600",
                                }}
                              />
                              <Typography
                                variant="textSm"
                                sx={{
                                  color: "grayscale.600",
                                }}
                              >
                                Balance: {selectedWallet.balance}
                              </Typography>
                            </Stack>
                          )}
                        </Box>
                      </Grid2>
                    </>
                  ) : (
                    <>
                      {/* Select Fiat Account (for Buy) */}
                      <Grid2 size={{ xs: 12 }}>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                          }}
                        >
                          <Typography
                            variant="textMdMedium"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            Select Fiat Account{" "}
                            <Typography
                              component="span"
                              sx={{ color: "error.main" }}
                            >
                              *
                            </Typography>
                          </Typography>
                          <SearchableSelect
                            name="fiatAccount"
                            label=""
                            placeholder="Choose your fiat account"
                            options={fiatAccountOptions}
                            required
                            size="small"
                            getOptionLabel={(option: FiatAccount) => {
                              if (typeof option === "string") return option;
                              return option.flag
                                ? `${option.flag} ${option.label}`
                                : option.label;
                            }}
                            renderOption={(props: any, option: FiatAccount) => {
                              const { key, ...otherProps } = props;
                              return (
                                <Box
                                  component="li"
                                  key={key}
                                  {...otherProps}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                  }}
                                >
                                  {option.flag && (
                                    <Typography sx={{ fontSize: "16px" }}>
                                      {option.flag}
                                    </Typography>
                                  )}
                                  <Typography>{option.label}</Typography>
                                </Box>
                              );
                            }}
                          />
                          {selectedAccount && (
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0.5}
                              sx={{ mt: 0.5 }}
                            >
                              <InfoOutlinedIcon
                                sx={{
                                  fontSize: 16,
                                  color: "grayscale.600",
                                }}
                              />
                              <Typography
                                variant="textSm"
                                sx={{
                                  color: "grayscale.600",
                                }}
                              >
                                Balance: {selectedAccount.balance}
                              </Typography>
                            </Stack>
                          )}
                        </Box>
                      </Grid2>
                    </>
                  )}

                  {/* Enter Amount */}
                  <Grid2 size={{ xs: 12 }}>
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                    >
                      <Typography
                        variant="textMdMedium"
                        sx={{
                          color: "grayscale.800",
                        }}
                      >
                        Enter amount to Exchange{" "}
                        <Typography
                          component="span"
                          sx={{ color: "error.main" }}
                        >
                          *
                        </Typography>
                      </Typography>
                      <RHFTextField
                        name="amount"
                        label=""
                        placeholder="Enter amount"
                        type="number"
                        required
                        size="small"
                        inputProps={{
                          step: "0.01",
                          min: "0",
                        }}
                      />
                    </Box>
                  </Grid2>
                </Grid2>
              </Box>

              {/* To Section */}
              <Box sx={{ mt: 4 }}>
                {/* Section Header */}
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mb: 3 }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      bgcolor: "primary.800",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Typography
                      variant="textMdMedium"
                      sx={{
                        color: "common.white",
                      }}
                    >
                      2
                    </Typography>
                  </Box>
                  <Typography
                    variant="textLgBold"
                    sx={{
                      color: "grayscale.800",
                    }}
                  >
                    To
                  </Typography>
                </Stack>

                <Grid2 container spacing={3}>
                  {/* Conditional rendering based on selected option */}
                  {selectedOption === "sell" ? (
                    <>
                      {/* Select Fiat Account (for Sell) */}
                      <Grid2 size={{ xs: 12 }}>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                          }}
                        >
                          <Typography
                            variant="textMdMedium"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            Select Fiat Account{" "}
                            <Typography
                              component="span"
                              sx={{ color: "error.main" }}
                            >
                              *
                            </Typography>
                          </Typography>
                          <SearchableSelect
                            name="fiatAccount"
                            label=""
                            placeholder="Choose your fiat account"
                            options={fiatAccountOptions}
                            required
                            size="small"
                            getOptionLabel={(option: FiatAccount) => {
                              if (typeof option === "string") return option;
                              return option.flag
                                ? `${option.flag} ${option.label}`
                                : option.label;
                            }}
                            renderOption={(props: any, option: FiatAccount) => {
                              const { key, ...otherProps } = props;
                              return (
                                <Box
                                  component="li"
                                  key={key}
                                  {...otherProps}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                  }}
                                >
                                  {option.flag && (
                                    <Typography sx={{ fontSize: "16px" }}>
                                      {option.flag}
                                    </Typography>
                                  )}
                                  <Typography>{option.label}</Typography>
                                </Box>
                              );
                            }}
                          />
                        </Box>
                      </Grid2>

                      {/* You will receive (for Sell) */}
                      <Grid2 size={{ xs: 12 }}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2,
                            bgcolor: "success.50",
                            border: "1px solid",
                            borderColor: "success.500",
                            borderRadius: "8px",
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.5,
                          }}
                        >
                          <Typography
                            variant="textSm"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            You will receive
                          </Typography>
                          <Typography
                            variant="textLgBold"
                            sx={{
                              color: "success.600",
                              fontSize: "24px",
                            }}
                          >
                            {receivedAmount}
                          </Typography>
                          <Typography
                            variant="textMdMedium"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            {selectedAccount?.currency || "EUR"}
                          </Typography>
                        </Paper>
                      </Grid2>
                    </>
                  ) : selectedOption === "crypto-to-crypto" ? (
                    <>
                      {/* Select Crypto Wallet (for Crypto to Crypto) */}
                      <Grid2 size={{ xs: 12 }}>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                          }}
                        >
                          <Typography
                            variant="textMdMedium"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            Select Crypto Wallet{" "}
                            <Typography
                              component="span"
                              sx={{ color: "error.main" }}
                            >
                              *
                            </Typography>
                          </Typography>
                          <SearchableSelect
                            name="toCryptoWallet"
                            label=""
                            placeholder="Choose your crypto wallet"
                            options={cryptoWalletOptions.filter(
                              (w) => w._id !== cryptoWallet?._id,
                            )}
                            required
                            size="small"
                            getOptionLabel={(option: CryptoWallet) => {
                              if (typeof option === "string") return option;
                              return option.label;
                            }}
                            renderOption={(
                              props: any,
                              option: CryptoWallet,
                            ) => {
                              const { key, ...otherProps } = props;
                              return (
                                <Box
                                  component="li"
                                  key={key}
                                  {...otherProps}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                  }}
                                >
                                  <Box
                                    sx={{
                                      width: 32,
                                      height: 32,
                                      borderRadius: "50%",
                                      bgcolor:
                                        option.currency === "USDT"
                                          ? "success.500"
                                          : "info.500",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      flexShrink: 0,
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontSize: "14px",
                                        fontWeight: 700,
                                        color: "common.white",
                                      }}
                                    >
                                      {option.icon}
                                    </Typography>
                                  </Box>
                                  <Typography>{option.label}</Typography>
                                </Box>
                              );
                            }}
                          />
                        </Box>
                      </Grid2>

                      {/* You will receive (for Crypto to Crypto) */}
                      <Grid2 size={{ xs: 12 }}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2,
                            bgcolor: "success.50",
                            border: "1px solid",
                            borderColor: "success.500",
                            borderRadius: "8px",
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.5,
                          }}
                        >
                          <Typography
                            variant="textSm"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            You will receive
                          </Typography>
                          <Typography
                            variant="textLgBold"
                            sx={{
                              color: "success.600",
                              fontSize: "24px",
                            }}
                          >
                            {receivedAmount}
                          </Typography>
                          <Typography
                            variant="textMdMedium"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            {toCryptoWallet?.currency || "USDT"}
                          </Typography>
                        </Paper>
                      </Grid2>
                    </>
                  ) : (
                    <>
                      {/* Select Crypto Wallet (for Buy) */}
                      <Grid2 size={{ xs: 12 }}>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                          }}
                        >
                          <Typography
                            variant="textMdMedium"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            Select Crypto Wallet{" "}
                            <Typography
                              component="span"
                              sx={{ color: "error.main" }}
                            >
                              *
                            </Typography>
                          </Typography>
                          <SearchableSelect
                            name="cryptoWallet"
                            label=""
                            placeholder="Choose your crypto wallet"
                            options={cryptoWalletOptions}
                            required
                            size="small"
                            getOptionLabel={(option: CryptoWallet) => {
                              if (typeof option === "string") return option;
                              return option.label;
                            }}
                            renderOption={(
                              props: any,
                              option: CryptoWallet,
                            ) => {
                              const { key, ...otherProps } = props;
                              return (
                                <Box
                                  component="li"
                                  key={key}
                                  {...otherProps}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                  }}
                                >
                                  <Box
                                    sx={{
                                      width: 32,
                                      height: 32,
                                      borderRadius: "50%",
                                      bgcolor:
                                        option.currency === "USDT"
                                          ? "success.500"
                                          : "info.500",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      flexShrink: 0,
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontSize: "14px",
                                        fontWeight: 700,
                                        color: "common.white",
                                      }}
                                    >
                                      {option.icon}
                                    </Typography>
                                  </Box>
                                  <Typography>{option.label}</Typography>
                                </Box>
                              );
                            }}
                          />
                        </Box>
                      </Grid2>

                      {/* You will receive (for Buy) */}
                      <Grid2 size={{ xs: 12 }}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2,
                            bgcolor: "success.50",
                            border: "1px solid",
                            borderColor: "success.500",
                            borderRadius: "8px",
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.5,
                          }}
                        >
                          <Typography
                            variant="textSm"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            You will receive
                          </Typography>
                          <Typography
                            variant="textLgBold"
                            sx={{
                              color: "success.600",
                              fontSize: "24px",
                            }}
                          >
                            {receivedAmount}
                          </Typography>
                          <Typography
                            variant="textMdMedium"
                            sx={{
                              color: "grayscale.800",
                            }}
                          >
                            {cryptoWallet?.currency || "USDT"}
                          </Typography>
                        </Paper>
                      </Grid2>
                    </>
                  )}
                </Grid2>
              </Box>

              {/* Additional Information Section */}
              <Box sx={{ mt: 4 }}>
                {/* Section Header */}
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mb: 3 }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      bgcolor: "primary.800",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Typography
                      variant="textMdMedium"
                      sx={{
                        color: "common.white",
                      }}
                    >
                      3
                    </Typography>
                  </Box>
                  <Typography
                    variant="textLgBold"
                    sx={{
                      color: "grayscale.800",
                    }}
                  >
                    Additional Information
                  </Typography>
                </Stack>

                <Grid2 container spacing={3}>
                  {/* Purpose of Conversion */}
                  <Grid2 size={{ xs: 12 }}>
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                    >
                      <Typography
                        variant="textMdMedium"
                        sx={{
                          color: "grayscale.800",
                        }}
                      >
                        {selectedOption === "sell"
                          ? "What is the purpose of converting crypto to fiat?"
                          : selectedOption === "crypto-to-crypto"
                            ? "What is the purpose of converting crypto to crypto?"
                            : "What is the purpose of converting fiat to crypto?"}
                      </Typography>
                      <SearchableSelect
                        name="purpose"
                        label=""
                        placeholder="Select"
                        options={purposeOptions}
                        size="small"
                        getOptionLabel={(option: any) => {
                          if (typeof option === "string") return option;
                          return option.label;
                        }}
                      />
                    </Box>
                  </Grid2>

                  {/* How will crypto/fiat be used */}
                  <Grid2 size={{ xs: 12 }}>
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                    >
                      <Typography
                        variant="textMdMedium"
                        sx={{
                          color: "grayscale.800",
                        }}
                      >
                        {selectedOption === "sell"
                          ? "What will you do with the fiat currency?"
                          : selectedOption === "crypto-to-crypto"
                            ? "How will crypto be used once converted?"
                            : "How will crypto be used once converted?"}{" "}
                        <Box component="span" sx={{ color: "error.main" }}>
                          *
                        </Box>
                      </Typography>
                      <SearchableSelect
                        name="usage"
                        label=""
                        placeholder="Select"
                        options={usageOptions}
                        size="small"
                        getOptionLabel={(option: any) => {
                          if (typeof option === "string") return option;
                          return option.label;
                        }}
                      />
                    </Box>
                  </Grid2>
                </Grid2>
              </Box>

              {/* Complete Exchange Button */}
              <Box sx={{ mt: 4 }}>
                <Grid2 container spacing={3}>
                  <Grid2 size={{ xs: 12 }}>
                    <Button
                      variant="contained"
                      onClick={handleSubmit(onSubmit)}
                      fullWidth
                      sx={{
                        bgcolor: "grayscale.800",
                        color: "common.white",
                        py: 1.5,
                        borderRadius: "8px",
                        "&:hover": {
                          bgcolor: "grayscale.900",
                        },
                      }}
                      endIcon={
                        <Typography
                          sx={{
                            color: "common.white",
                            fontSize: "18px",
                            fontWeight: 400,
                            lineHeight: 1,
                          }}
                        >
                          »
                        </Typography>
                      }
                    >
                      Complete Exchange
                    </Button>
                  </Grid2>
                </Grid2>
              </Box>
            </FormProvider>
          </Box>
        </Grid2>

        {/* Right Column: Live Rate & Transaction Summary */}
        <Grid2 size={{ xs: 12, lg: 4 }}>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            {/* Live Rate Card */}
            <Paper
              elevation={0}
              sx={{
                width: "100%",
                borderRadius: "16px",
                padding: "24px",
                backgroundColor: "common.white",
              }}
            >
              {/* Header */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Image
                    src={ChartLineUp}
                    alt="Chart Line"
                    width={24}
                    height={24}
                    style={{
                      objectFit: "contain",
                    }}
                  />
                  <Typography
                    variant="textLgBold"
                    sx={{
                      color: "grayscale.800",
                    }}
                  >
                    Live Rate
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    bgcolor: "success.50",
                    px: 1.5,
                    py: 0.5,
                    borderRadius: "12px",
                  }}
                >
                  <AccessTimeIcon
                    sx={{
                      color: "success.600",
                      fontSize: 16,
                    }}
                  />
                  <Typography
                    variant="textSm"
                    sx={{
                      color: "success.600",
                      fontWeight: 600,
                    }}
                  >
                    Live
                  </Typography>
                </Box>
              </Box>

              {/* Exchange Rate Display */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  gap: 3,
                  mt: 3,
                  bgcolor: "grayscale.100",
                  borderRadius: "12px",
                  padding: "24px",
                }}
              >
                {/* From Currency */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 0.5,
                  }}
                >
                  <Typography
                    sx={{
                      color: "grayscale.800",
                      fontSize: "40px",
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    1
                  </Typography>
                  <Typography
                    sx={{
                      color: "grayscale.800",
                      fontSize: "14px",
                      fontWeight: 400,
                    }}
                  >
                    {selectedOption === "sell" ||
                    selectedOption === "crypto-to-crypto"
                      ? selectedWallet?.currency || "USDT"
                      : selectedAccount?.currency || "GBP"}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    color: "grayscale.800",
                    fontSize: "32px",
                    fontWeight: 700,
                    lineHeight: 1,
                    mt: 0.5,
                  }}
                >
                  =
                </Typography>
                {/* To Currency */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 0.5,
                  }}
                >
                  <Typography
                    sx={{
                      color: "grayscale.800",
                      fontSize: "40px",
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    {parseFloat(exchangeRate).toFixed(2)}
                  </Typography>
                  <Typography
                    sx={{
                      color: "grayscale.800",
                      fontSize: "14px",
                      fontWeight: 400,
                    }}
                  >
                    {selectedOption === "sell"
                      ? selectedAccount?.currency || "EUR"
                      : selectedOption === "crypto-to-crypto"
                        ? toCryptoWallet?.currency || "USDT"
                        : cryptoWallet?.currency || "USDT"}
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Transaction Summary Card */}
            <Paper
              elevation={0}
              sx={{
                width: "100%",
                borderRadius: "16px",
                padding: "24px",
                backgroundColor: "common.white",
              }}
            >
              {/* Header */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 3,
                }}
              >
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    bgcolor: "primary.50",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Image
                    src={BankInfoCircle}
                    alt="Bank Info"
                    width={20}
                    height={20}
                    style={{
                      objectFit: "contain",
                    }}
                  />
                </Box>
                <Typography
                  variant="textLgBold"
                  sx={{
                    color: "grayscale.800",
                  }}
                >
                  Transaction Summary
                </Typography>
              </Box>

              {/* Transaction Details */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/* Exchange Amount */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="textMdMedium"
                    sx={{
                      color: "grayscale.800",
                    }}
                  >
                    Exchange Amount
                  </Typography>
                  <Typography
                    variant="textMdMedium"
                    sx={{
                      color: "grayscale.600",
                    }}
                  >
                    {amount || "0.00"}{" "}
                    {selectedOption === "sell" ||
                    selectedOption === "crypto-to-crypto"
                      ? selectedWallet?.currency || "USDT"
                      : selectedAccount?.currency || "GBP"}
                  </Typography>
                </Box>

                {/* Transaction Fee */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="textMdMedium"
                    sx={{
                      color: "grayscale.800",
                    }}
                  >
                    Transaction Fee
                  </Typography>
                  <Typography
                    variant="textMdMedium"
                    sx={{
                      color: "grayscale.600",
                    }}
                  >
                    0.00{" "}
                    {selectedOption === "sell" ||
                    selectedOption === "crypto-to-crypto"
                      ? selectedWallet?.currency || "USDT"
                      : selectedAccount?.currency || "GBP"}
                  </Typography>
                </Box>

                {/* Divider */}
                <Box
                  sx={{
                    width: "100%",
                    height: "1px",
                    bgcolor: "grayscale.200",
                    my: 1,
                  }}
                />

                {/* You Receive */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Typography
                    variant="textMdMedium"
                    sx={{
                      color: "grayscale.800",
                    }}
                  >
                    You Receive
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                    }}
                  >
                    <Typography
                      sx={{
                        color: "grayscale.800",
                        fontSize: "24px",
                        fontWeight: 700,
                        lineHeight: 1.2,
                      }}
                    >
                      {receivedAmount}
                    </Typography>
                    <Typography
                      variant="textMdMedium"
                      sx={{
                        color: "grayscale.600",
                        fontSize: "14px",
                        mt: 0.5,
                      }}
                    >
                      {selectedOption === "sell"
                        ? selectedAccount?.currency || "EUR"
                        : selectedOption === "crypto-to-crypto"
                          ? toCryptoWallet?.currency || "USDT"
                          : cryptoWallet?.currency || "USDT"}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Box>
        </Grid2>
      </Grid2>

      {/* OTP Verification Modal */}

      <CustomModal
        open={openOtpModal}
        onClose={handleCloseOtpModal}
        title="Verify Transfer"
        maxWidth="sm"
        hideFooter={true}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            px: 3,
            pb: 2,
            pt: 1,
          }}
        >
          {/* Verify Heading */}
          <Typography
            sx={{
              color: "grayscale.800",
              fontSize: "32px",
              fontWeight: 700,
              mb: 0.5,
            }}
          >
            Verify
          </Typography>

          {/* Subtitle */}
          <Typography
            sx={{
              color: "grayscale.600",
              fontSize: "16px",
              fontWeight: 400,
              mb: 2.5,
            }}
          >
            Enter OTP from your email.
          </Typography>

          {/* OTP Input Fields */}
          <Box
            sx={{
              display: "flex",
              gap: 1.5,
              justifyContent: "center",
              mb: 2.5,
            }}
          >
            {otp.map((digit, index) => (
              <CommonTextField
                key={index}
                name={`otp-input-${index}`}
                value={digit}
                onChangeHandler={(value) =>
                  handleOtpChange(index, String(value))
                }
                onBlurHandler={() => {}}
                maxLength={1}
                fullWidth={false}
                size="small"
                autoFocus={index === 0}
                sx={{
                  width: "56px",
                  "& .MuiOutlinedInput-root": {
                    height: "48px",
                    "& fieldset": {
                      borderColor: "grayscale.300",
                      borderWidth: "1px",
                    },
                    "&:hover fieldset": {
                      borderColor: "grayscale.400",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "primary.main",
                      borderWidth: "1px",
                    },
                  },
                  "& .MuiInputBase-input": {
                    textAlign: "center",
                    fontSize: "20px",
                    fontWeight: 600,
                    padding: "8px 0",
                  },
                }}
                inputProps={{
                  onKeyDown: (e: React.KeyboardEvent) =>
                    handleOtpKeyDown(index, e),
                  style: {
                    textAlign: "center",
                    fontSize: "20px",
                    fontWeight: 600,
                  },
                }}
              />
            ))}
          </Box>

          {/* Action Buttons */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              width: "100%",
            }}
          >
            <Button
              variant="outlined"
              fullWidth
              onClick={handleCloseOtpModal}
              sx={{
                borderColor: "grayscale.300",
                color: "grayscale.800",
                borderRadius: "8px",
                py: 1.25,
                "&:hover": {
                  borderColor: "grayscale.400",
                  bgcolor: "transparent",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              fullWidth
              onClick={handleVerifyOtp}
              disabled={otp.join("").length !== 6}
              sx={{
                bgcolor: "grayscale.800",
                color: "common.white",
                borderRadius: "8px",
                py: 1.25,
                "&:hover": {
                  bgcolor: "grayscale.900",
                },
                "&.Mui-disabled": {
                  bgcolor: "grayscale.300",
                  color: "grayscale.500",
                },
              }}
            >
              Verify OTP
            </Button>
          </Box>
        </Box>
      </CustomModal>
    </Box>
  );
}

export default CryptoExchangeSection;

