"use client";

import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import type {
  FiatAccount,
  CryptoWallet,
  CryptoExchangeFormData,
} from "./crypto-exchange.interface";
import {
  fiatAccountOptions,
  cryptoWalletOptions,
  buyPurposeOptions,
  sellPurposeOptions,
  cryptoToCryptoPurposeOptions,
  buyUsageOptions,
  sellUsageOptions,
  cryptoToCryptoUsageOptions,
} from "./crypto-exchange.data";
const cryptoExchangeValidationSchema = Yup.object().shape({
  selectedOption: Yup.string()
    .oneOf(["buy", "sell", "crypto-to-crypto"], "Exchange type is required")
    .required("Exchange type is required"),
  fiatAccount: Yup.mixed()
    .nullable()
    .when("selectedOption", {
      is: (v: string) => v === "buy" || v === "sell",
      then: (schema) => schema.required("Fiat account is required"),
    }),
  amount: Yup.string()
    .required("Amount is required")
    .test("positive", "Amount must be greater than 0", (value) => {
      const num = parseFloat(value || "0");
      return !Number.isNaN(num) && num > 0;
    }),
  cryptoWallet: Yup.mixed()
    .nullable()
    .when("selectedOption", {
      is: (v: string) => v === "buy" || v === "sell" || v === "crypto-to-crypto",
      then: (schema) => schema.required("Crypto wallet is required"),
    }),
  toCryptoWallet: Yup.mixed()
    .nullable()
    .when("selectedOption", {
      is: "crypto-to-crypto",
      then: (schema) => schema.required("To crypto wallet is required"),
    }),
  purpose: Yup.mixed().nullable().optional(),
  usage: Yup.mixed().nullable().optional(),
});
const useCryptoExchange = () => {
  const [selectedOption, setSelectedOption] = useState<string>("crypto-to-crypto");
  const [selectedAccount, setSelectedAccount] = useState<FiatAccount | null>(null);
  const [selectedWallet, setSelectedWallet] = useState<CryptoWallet | null>(null);
  const [selectedToWallet, setSelectedToWallet] = useState<CryptoWallet | null>(null);
  const [openOtpModal, setOpenOtpModal] = useState(false);
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const methods = useForm<CryptoExchangeFormData>({
    resolver: yupResolver(cryptoExchangeValidationSchema) as any,
    mode: "onChange",
    defaultValues: {
      selectedOption: "crypto-to-crypto",
      fiatAccount: null,
      amount: "10.00",
      cryptoWallet: null,
      toCryptoWallet: null,
      purpose: null,
      usage: null,
    },
  });

  const { watch } = methods;
  const fiatAccount = watch("fiatAccount");
  const amount = watch("amount");
  const cryptoWallet = watch("cryptoWallet");
  const toCryptoWallet = watch("toCryptoWallet");
  const exchangeRate = "1.0";

  const receivedAmount = useMemo(() => {
    if (amount && exchangeRate) {
      return (parseFloat(amount) * parseFloat(exchangeRate)).toFixed(2);
    }
    return "0.00";
  }, [amount, exchangeRate]);

  useEffect(() => {
    if (fiatAccount) {
      const account = fiatAccountOptions.find(
        (acc) => acc._id === fiatAccount._id,
      );
      setSelectedAccount(account || null);
    } else {
      setSelectedAccount(null);
    }
  }, [fiatAccount]);

  useEffect(() => {
    if (cryptoWallet) {
      const wallet = cryptoWalletOptions.find(
        (w) => w._id === cryptoWallet._id,
      );
      setSelectedWallet(wallet || null);
    } else {
      setSelectedWallet(null);
    }
  }, [cryptoWallet]);

  useEffect(() => {
    if (toCryptoWallet) {
      const wallet = cryptoWalletOptions.find(
        (w) => w._id === toCryptoWallet._id,
      );
      setSelectedToWallet(wallet || null);
    } else {
      setSelectedToWallet(null);
    }
  }, [toCryptoWallet]);

  const purposeOptions = useMemo(() => {
    if (selectedOption === "sell") {
      return sellPurposeOptions;
    } else if (selectedOption === "crypto-to-crypto") {
      return cryptoToCryptoPurposeOptions;
    }
    return buyPurposeOptions;
  }, [selectedOption]);

  const usageOptions = useMemo(() => {
    if (selectedOption === "sell") {
      return sellUsageOptions;
    } else if (selectedOption === "crypto-to-crypto") {
      return cryptoToCryptoUsageOptions;
    }
    return buyUsageOptions;
  }, [selectedOption]);
  const handleSelectOption = (optionId: string) => {
    setSelectedOption(optionId);
    methods.setValue("selectedOption", optionId);
  };
  
  const onSubmit = (_data: CryptoExchangeFormData) => {
    setOpenOtpModal(true);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.charAt(0);
    }
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      setTimeout(() => {
        const nextInput = document.querySelector(
          `input[name="otp-input-${index + 1}"]`,
        ) as HTMLInputElement;
        nextInput?.focus();
      }, 0);
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      setTimeout(() => {
        const prevInput = document.querySelector(
          `input[name="otp-input-${index - 1}"]`,
        ) as HTMLInputElement;
        prevInput?.focus();
      }, 0);
    }
  };

  const handleVerifyOtp = () => {
    const otpString = otp.join("");
    if (otpString.length === 6) {
      setOpenOtpModal(false);
      setShowSuccessMessage(true);
      setOtp(["", "", "", "", "", ""]);

      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 5000);
    }
  };

  const handleCloseOtpModal = () => {
    setOpenOtpModal(false);
    setOtp(["", "", "", "", "", ""]);
  };

  return {
    selectedOption,
    selectedAccount,
    selectedWallet,
    selectedToWallet,
    openOtpModal,
    otp,
    showSuccessMessage,
    exchangeRate,
    receivedAmount,
    purposeOptions,
    usageOptions,
    methods,
    fiatAccount,
    amount,
    cryptoWallet,
    toCryptoWallet,
    setSelectedOption,
    handleSelectOption,
    onSubmit,
    handleOtpChange,
    handleOtpKeyDown,
    handleVerifyOtp,
    handleCloseOtpModal,
    setShowSuccessMessage,
  };
};

export default useCryptoExchange;

