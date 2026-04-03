"use client";

import React from "react";
import type { FasterPaymentProps } from "./faster-payment.interface";
import PaymentTypeTabContent from "../../components/payment-type-tab-content";

const FasterPayment = ({
  data,
  enabled,
  onFeeChange,
  onEnabledChange,
  onCreateOfferLetter,
  onRegisterResetCallback,
}: FasterPaymentProps) => {
  return (
    <PaymentTypeTabContent
      enabled={enabled}
      onFeeChange={onFeeChange}
      otherFees={data.otherFees}
      paymentType="Faster Payments"
      incomingFees={data.incomingFees}
      outgoingFees={data.outgoingFees}
      exchangeFees={data.exchangeFees}
      onEnabledChange={onEnabledChange}
      onCreateOfferLetter={onCreateOfferLetter}
      onRegisterResetCallback={onRegisterResetCallback}
    />
  );
};

export default FasterPayment;

