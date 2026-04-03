import React from "react";
import BeneficiaryDetails from "./beneficiary-details";
import Confirmation from "./confirmation";
import Done from "./done";
import type { BeneficiaryFormData } from "../use-add-beneficiaries";

interface StepContentProps {
  goToStep?: (step: number) => void;
  onNext?: () => void;
  onBack?: () => void;
  activeStep?: number;
  formData?: BeneficiaryFormData;
  isSubmitting?: boolean;
  onMakePayment?: () => void | Promise<void>;
  onClose?: () => void;
  beneficiaryId?: string | null;
}

export const renderStepContent = (step: number, props?: StepContentProps) => {
  switch (step) {
    case 0:
      return <BeneficiaryDetails onNext={props?.onNext ?? (() => { })} activeStep={props?.activeStep ?? 0} beneficiaryId={props?.beneficiaryId} />;
    case 1:
      return <Confirmation goToStep={props?.goToStep} onNext={props?.onNext} onBack={props?.onBack} formData={props?.formData} isSubmitting={props?.isSubmitting} />;
    case 2:
      return <Done onMakePayment={props?.onMakePayment} onClose={props?.onClose} onBack={props?.onBack} isSubmitting={props?.isSubmitting} formData={props?.formData} />;
    default:
      return <BeneficiaryDetails onNext={props?.onNext ?? (() => { })} activeStep={props?.activeStep ?? 0} beneficiaryId={props?.beneficiaryId} />;
  }
};

