"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import type { TransferFormValues } from "./transfer.interface";
import { DEFAULT_TRANSFER_FORM_VALUES, getTransferValidationSchema } from "./transfer.data";
import { usePostTransferAndPaymentsMutation, usePostTransactionFeeMutation } from "@root/services/app/transfer-and-payments/transfer-and-payments-api";
import toast from "react-hot-toast";

export const useTransfer = (onBack?: () => void) => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const [postTransfer, { isLoading: isTransferLoading }] =
    usePostTransferAndPaymentsMutation();

  const [postTransactionFee, { isLoading: isFeeLoading }] =
    usePostTransactionFeeMutation();

  const [processingFee, setProcessingFee] = useState(0);

  const methods = useForm<TransferFormValues>({
    resolver: yupResolver(getTransferValidationSchema()) as any,
    mode: "onChange",
    defaultValues: DEFAULT_TRANSFER_FORM_VALUES,
  });

  const { watch, setValue, handleSubmit } = methods;
  const currency = watch("currency");
  const fromAccount = watch("fromAccount");
  const receiverAccount = watch("receiverAccount");
  const formValues = watch();
  const amount = formValues?.amount || "0";
  const transferAmount = parseFloat(amount?.replace(/[£€$,]/g, "")) || 0;
  const totalAmount = transferAmount + processingFee;

  useEffect(() => {
    const fetchProcessingFee = async () => {
      if (fromAccount?.id && transferAmount > 0) {
        try {
          const response = await postTransactionFee({
            body: {
              accountId: fromAccount.id,
              amount: transferAmount,
              direction: "outgoing",
            },
          })?.unwrap();

          if (response?.data?.processingFee !== undefined) {
            setProcessingFee(response?.data?.processingFee);
          }
        } catch {
          setProcessingFee(0);
        }
      } else {
        setProcessingFee(0);
      }
    };

    fetchProcessingFee();
  }, [fromAccount?.id, transferAmount, postTransactionFee]);

  const handleBack = () => {
    if (onBack) onBack();
    else router?.push(paths?.makePayment);
  };

  const onSubmit = async (data: TransferFormValues) => {
    const transferPayload = {
      senderAccountId: data?.fromAccount?.id,
      receiverAccountId: data?.receiverAccount?.id,
      currencyCode: data?.currency,
      amount: data?.amount,
      totalAmount: totalAmount,
      processingFee: processingFee,
      reference: data?.reference,
      provider: data?.fromAccount?.serviceProvider?.name,
    };

    try {
      const response = await postTransfer({ body: transferPayload })?.unwrap();
      toast.success(response?.message ?? "Transfer successful");
      setIsModalOpen(false);
      setIsSuccessModalOpen(true);
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Failed to transfer. Please try again.");
    }
  };

  const handleFormSubmit = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleConfirmPayment = async () => {
    const currentFormValues = watch();
    await onSubmit(currentFormValues);
  };

  const handleCloseSuccessModal = () => {
    setIsSuccessModalOpen(false);
  };

  const handleViewListing = () => {
    setIsSuccessModalOpen(false);
    router?.push(paths?.transferAndPayments);
  };

  return {
    amount,
    methods,
    currency,
    setValue,
    formValues,
    handleBack,
    fromAccount,
    isModalOpen,
    totalAmount,
    isFeeLoading,
    handleSubmit,
    processingFee,
    transferAmount,
    receiverAccount,
    handleCloseModal,
    handleFormSubmit,
    handleViewListing,
    isTransferLoading,
    isSuccessModalOpen,
    handleConfirmPayment,
    handleCloseSuccessModal,
  };
};


