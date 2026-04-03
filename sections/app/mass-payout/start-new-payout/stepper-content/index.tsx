"use client";
import { Step1 } from "./account-details/account-details";
import AddBeneficiaries from "./add-beneficiaries";
import PaymentDetails from "./payment-details";
import PaymentSchedule from "./payment-schedule";
import { ReviewSubmit } from "./review-submit";

export const renderStepContent = (step: number, massPayoutId?: string) => {
  switch (step) {
    case 0:
      return <Step1 />;
    case 1:
      return <AddBeneficiaries />;
    case 2:
      return <PaymentDetails massPayoutId={massPayoutId ?? ""} />;
    case 3:
      return <PaymentSchedule />;
    case 4:
      return <ReviewSubmit />;
    default:
      return null;
  }
};

