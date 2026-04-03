'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

// Beneficiary Form Data Interface
export interface BeneficiaryFormData {
  // Step 1 - Personal Information
  title: { _id: string; label: string } | null;
  firstName: string;
  lastName: string;
  dateOfBirth: Date | null;
  email: string;
  phoneNumber: string;
  designation: string;
  shareSize: string;
  nationality: { _id: string; label: string } | null;
  companyName: string;
  registrationNumber: string;
  
  // Step 2 - Address and Occupation Information
  addressLine1: string;
  addressLine2: string;
  country: { _id: string; label: string } | null;
  city: string;
  postCode: string;
  occupationCategory: string;
  occupationSubcategory: string;
  occupationTitle: string;
}

// Validation Schema
export const beneficiaryValidationSchema = Yup.object().shape({
  title: Yup.object().nullable(),
  firstName: Yup.string().nullable(),
  lastName: Yup.string().nullable(),
  dateOfBirth: Yup.date().nullable(),
  email: Yup.string().email().nullable(),
  phoneNumber: Yup.string().nullable(),
  designation: Yup.string().nullable(),
  shareSize: Yup.string().nullable(),
  nationality: Yup.object().nullable(),
  companyName: Yup.string().nullable(),
  registrationNumber: Yup.string().nullable(),
  addressLine1: Yup.string().nullable(),
  addressLine2: Yup.string().nullable(),
  country: Yup.object().nullable(),
  city: Yup.string().nullable(),
  postCode: Yup.string().nullable(),
  occupationCategory: Yup.string().nullable(),
  occupationSubcategory: Yup.string().nullable(),
  occupationTitle: Yup.string().nullable(),
}) as Yup.ObjectSchema<BeneficiaryFormData>;

export const useAddBeneficiary = () => {
  const [isBeneficiaryModalOpen, setIsBeneficiaryModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const methods = useForm<BeneficiaryFormData>({
    resolver: yupResolver(beneficiaryValidationSchema),
    defaultValues: {
      title: null,
      firstName: '',
      lastName: '',
      dateOfBirth: null,
      email: '',
      phoneNumber: '',
      designation: '',
      shareSize: '',
      nationality: null,
      companyName: '',
      registrationNumber: '',
      addressLine1: '',
      addressLine2: '',
      country: null,
      city: '',
      postCode: '',
      occupationCategory: '',
      occupationSubcategory: '',
      occupationTitle: '',
    },
  });

  const handleOpenBeneficiaryModal = () => {
    setIsBeneficiaryModalOpen(true);
    setCurrentStep(1);
  };

  const handleCloseBeneficiaryModal = () => {
    setIsBeneficiaryModalOpen(false);
    setCurrentStep(1);
    methods.reset();
  };

  const handleNext = () => {
    setCurrentStep(2);
  };

  const handlePrevious = () => {
    setCurrentStep(1);
  };

  const handleSubmit = (data: BeneficiaryFormData) => {
    console.log('Beneficiary Data:', data);
    // TODO: API integration
    handleCloseBeneficiaryModal();
  };

  return {
    isBeneficiaryModalOpen,
    currentStep,
    methods,
    handleOpenBeneficiaryModal,
    handleCloseBeneficiaryModal,
    handleNext,
    handlePrevious,
    handleSubmit,
  };
};
