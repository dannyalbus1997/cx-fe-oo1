"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import {
  addAssociatedPartyValidationSchema,
  addAssociatedPartyDefaultValues,
  mapFormDataToPayload,
  type AddAssociatedPartyFormData,
} from "./add-associated-party-modal.data";
import { useAddAssociatedPartyMutation } from "@root/services/app/accounts-api/accounts-api";

export const useAddAssociatedPartyModal = (applicantId: any) => {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const [addAssociatedParty, { isLoading: isSubmitting }] = useAddAssociatedPartyMutation();

  const methods = useForm<AddAssociatedPartyFormData>({
    resolver: yupResolver(addAssociatedPartyValidationSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: addAssociatedPartyDefaultValues,
  });

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setCurrentStep(1);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentStep(1);
    methods.reset(addAssociatedPartyDefaultValues);
  };
  const STEP_1_REQUIRED_FIELDS: (keyof AddAssociatedPartyFormData)[] = [
    "firstName",
    "lastName",
    "dateOfBirth",
    "email",
    "phoneNumber",
    "designation",
    "nationality",
  ];

  const handleNext = async () => {
    const isValid = await methods.trigger(STEP_1_REQUIRED_FIELDS);
    if (isValid) setCurrentStep(2);
  };

  const handlePrevious = () => {
    setCurrentStep(1);
  };

  const handleSubmit = async (data: AddAssociatedPartyFormData) => {
    if (!applicantId) {
      toast.error("Company not found. Please open from a valid client.");
      return;
    }
    try {
      const payload = mapFormDataToPayload(data, applicantId);
      await addAssociatedParty(payload).unwrap();
      toast.success("Associated party added successfully");
      handleCloseModal();
    } catch (error: any) {
      const msg =
        error?.data?.message ??
        (Array.isArray(error?.data?.errors)
          ? error.data.errors.join(" ")
          : "Failed to add associated party. Please try again.");
      toast.error(msg);
    }
  };

  return {
    isModalOpen,
    currentStep,
    methods,
    handleOpenModal,
    handleCloseModal,
    handleNext,
    handlePrevious,
    handleSubmit,
    isSubmitting,
  };
};
