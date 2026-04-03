"use client";

import React from "react";

import PaymentTypeTabContent from "../../components/payment-type-tab-content";
import type { SepaProps } from "./sepa.interface";

const Sepa = ({
  data,
  enabled,
  onFeeChange,
  onEnabledChange,
  onCreateOfferLetter,
  onRegisterResetCallback,
}: SepaProps) => {
  return (
    <PaymentTypeTabContent
      paymentType="SEPA"
      enabled={enabled}
      onFeeChange={onFeeChange}
      otherFees={data.otherFees}
      incomingFees={data.incomingFees}
      outgoingFees={data.outgoingFees}
      exchangeFees={data.exchangeFees}
      onEnabledChange={onEnabledChange}
      onCreateOfferLetter={onCreateOfferLetter}
      onRegisterResetCallback={onRegisterResetCallback}
    />
  );
};

export default Sepa;
