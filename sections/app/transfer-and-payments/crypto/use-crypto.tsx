"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter, useSearchParams } from "next/navigation";
import { paths } from "@root/path";
import type { CryptoFormValues } from "./crypto.interface";
import { DEFAULT_CRYPTO_FORM_VALUES, getCryptoValidationSchema } from "./crypto.data";

export const useCrypto = (onBack?: () => void) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  // const id = searchParams.get("id");
  const name = searchParams.get("name");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const methods = useForm<CryptoFormValues>({
    resolver: yupResolver(getCryptoValidationSchema()) as any,
    mode: "onChange",
    defaultValues: DEFAULT_CRYPTO_FORM_VALUES,
  });

  const { watch, setValue, handleSubmit } = methods;
  const fromWallet = watch("fromWallet");
  const beneficiaryWallet = watch("beneficiaryWallet");

  const formValues = watch();
  const amount = formValues.amount || "0";
  const transferAmount = parseFloat(amount.replace(/[£€$,]/g, "")) || 0;
  const processingFee = 0.2;
  const totalAmount = transferAmount + processingFee;

  const handleBack = () => {
    if (onBack) onBack();
    else router?.push(paths?.makePayment);
  };

  const onSubmit = async () => {
    // const transferPayload = {
    //   senderAccountId: data?.fromAccount?.id,
    //   receiverAccountId: data?.receiverAccount?.id,
    //   currencyCode: data?.currency,
    //   amount: data?.amount,
    //   totalAmount: totalAmount,
    //   processingFee: processingFee,
    //   reference: data?.reference,
    //   provider: data?.fromAccount?.serviceProvider?.name,
    // };

    // await postTransfer({ body: transferPayload })?.unwrap();
    // setIsModalOpen(false);
    // setIsSuccessModalOpen(true);
  };

  const handleFormSubmit = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleConfirmPayment = async () => {
    // const currentFormValues = watch();
    // await onSubmit(currentFormValues);
  };

  const handleCloseSuccessModal = () => {
    setIsSuccessModalOpen(false);
  };

  const handleViewListing = () => {
    setIsSuccessModalOpen(false);
    router?.push(paths?.transferAndPayments);
  };

  return {
    router,
    amount,
    methods,
    onSubmit,
    setValue,
    formValues,
    handleBack,
    fromWallet,
    isModalOpen,
    totalAmount,
    handleSubmit,
    processingFee,
    transferAmount,
    handleCloseModal,
    handleFormSubmit,
    beneficiaryWallet,
    handleViewListing,
    isSuccessModalOpen,
    handleConfirmPayment,
    handleCloseSuccessModal,
    name,
  };
};


