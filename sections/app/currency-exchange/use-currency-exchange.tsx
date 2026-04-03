"use client";
import { useState, useEffect } from "react";
import type React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { successSnackbar } from "@root/utils/libs";
import {
  defaultFormValues,
  defaultExchangeRate,
  defaultFromCurrency,
  defaultToCurrency,
} from "./currency-exchange.data";
import { useRouter } from "next/navigation";

// Validation schema
const validationSchema = Yup.object().shape({
  account: Yup.string().required("Account is required"),
  amount: Yup.string()
    .required("Amount is required")
    .test("is-positive", "Amount must be greater than 0", (value) => {
      const numValue = parseFloat(value || "0");
      return numValue > 0;
    }),
  beneficiary: Yup.string().required("Beneficiary is required"),
  purpose: Yup.string().required("Purpose of Transfer is required"),
  sourceOfFunds: Yup.string().required("Source of Funds is required"),
  description: Yup.string().required("Description is required"),
  document: Yup.mixed()
    .required("Document is required")
    .test(
      "is-file",
      "Document is required",
      (value) => value !== null && value !== undefined,
    ) as any,
});

export const useCurrencyExchange = () => {
  const router = useRouter();
  const methods = useForm<any>({
    resolver: yupResolver(validationSchema),
    defaultValues: defaultFormValues,
    mode: "onChange",
  });

  const { watch, setValue, trigger } = methods;
  const amount = watch("amount");
  const [exchangeRate] = useState(defaultExchangeRate);
  const [fromCurrency] = useState(defaultFromCurrency);
  const [toCurrency] = useState(defaultToCurrency);

  // Upload modal state
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // OTP modal state
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleIncrement = () => {
    const currentValue = parseFloat(amount || "0");
    const newValue = (currentValue + 0.01).toFixed(2);
    setValue("amount", newValue);
  };

  const handleDecrement = () => {
    const currentValue = parseFloat(amount || "0");
    if (currentValue > 0) {
      const newValue = (currentValue - 0.01).toFixed(2);
      setValue("amount", newValue);
    }
  };

  const calculateReceiveAmount = () => {
    const amountValue = parseFloat(amount || "0");
    return (amountValue * exchangeRate).toFixed(2);
  };

  const { handleSubmit } = methods;

  const handleFormSubmit = handleSubmit(() => {
    // Don't open OTP modal if already submitted
    if (isSubmitted) {
      return;
    }
    // Open OTP modal if validation passes
    setIsOtpModalOpen(true);
  });

  const onSubmit = (data: any) => {
    console.log("Form submitted:", data);
    // This will be called after OTP verification
  };

  const handleAccountChange = (newValue: any) => {
    setValue("account", newValue?._id || "");
  };

  const handleBeneficiaryChange = (newValue: any) => {
    setValue("beneficiary", newValue?._id || "");
  };

  const handlePurposeChange = (newValue: any) => {
    setValue("purpose", newValue?._id || "");
  };

  const handleSourceOfFundsChange = (newValue: any) => {
    setValue("sourceOfFunds", newValue?._id || "");
  };

  // Upload modal handlers
  const handleOpenModal = () => {
    setIsUploadModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsUploadModalOpen(false);
    setUploadedFile(null);
    setUploadProgress(0);
  };

  const handleFileSelect = (file: File | null) => {
    if (file) {
      setUploadedFile(file);
      // Simulate upload progress
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    handleFileSelect(file);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setUploadProgress(0);
  };

  const handleSubmitUpload = async () => {
    if (uploadedFile) {
      setValue("document", uploadedFile as any, { shouldValidate: true });
      await trigger("document");
      handleCloseModal();
    }
  };

  // Utility functions
  const getFileFormat = (file: File) => {
    if (file.type.includes("pdf")) return "PDF";
    if (file.type.includes("png")) return "PNG";
    if (file.type.includes("jpeg") || file.type.includes("jpg")) return "JPG";
    return file.name.split(".").pop()?.toUpperCase() || "Unknown";
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  // OTP handlers
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Only take the last character
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      setTimeout(() => {
        const nextInput = document.getElementById(`otp-input-${index + 1}`);
        nextInput?.focus();
      }, 0);
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const input = document.getElementById(`otp-input-${index - 1}`);
      input?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const pastedArray = pastedData.split("");
    const newOtp = [...otp];

    for (let i = 0; i < 6 && i < pastedArray.length; i++) {
      newOtp[i] = pastedArray[i];
    }

    setOtp(newOtp);
  };

  const handleCloseOtpModal = () => {
    setIsOtpModalOpen(false);
    setOtp(Array(6).fill(""));
    // Reset focus if modal was closed without verification
    setTimeout(() => {
      const firstInput = document.getElementById("otp-input-0");
      if (firstInput) {
        firstInput.blur();
      }
    }, 100);
  };

  const handleVerifyOtp = () => {
    const otpString = otp.join("");
    if (otpString.length === 6) {
      // Verify OTP (in real app, this would be an API call)
      // For now, we'll just simulate success
      setIsOtpModalOpen(false);
      setOtp(Array(6).fill(""));
      setIsSubmitted(true);

      // Submit the form after successful OTP verification
      const formData = methods.getValues();
      onSubmit(formData);
      // Show success toast message
      successSnackbar("Currency Exchanged Successfully.");

      // Reset form immediately after submission
      methods.reset();

      // Allow new submission after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }
  };

  // Auto-focus first OTP input when modal opens
  useEffect(() => {
    if (isOtpModalOpen) {
      setTimeout(() => {
        const firstInput = document.getElementById("otp-input-0");
        firstInput?.focus();
      }, 100);
    }
  }, [isOtpModalOpen]);

  return {
    methods,
    amount,
    exchangeRate,
    fromCurrency,
    toCurrency,
    handleIncrement,
    handleDecrement,
    calculateReceiveAmount,
    handleFormSubmit,
    handleSubmit,
    onSubmit,
    handleAccountChange,
    handleBeneficiaryChange,
    handlePurposeChange,
    handleSourceOfFundsChange,
    // Upload modal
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
    handleSubmitUpload,
    getFileFormat,
    formatFileSize,
    // OTP modal
    isOtpModalOpen,
    otp,
    handleOtpChange,
    handleOtpKeyDown,
    handleOtpPaste,
    handleCloseOtpModal,
    handleVerifyOtp,
    router,
  };
};
