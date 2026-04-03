"use client";

import React from "react";
import type { ChapsIntlProps } from "./chaps-intl.interface";
import PaymentTypeTabContent from "../../components/payment-type-tab-content";

const ChapsIntl = ({
  data,
  enabled,
  onFeeChange,
  onEnabledChange,
  onCreateOfferLetter,
  onRegisterResetCallback,
}: ChapsIntlProps) => {
  return (
    <PaymentTypeTabContent
      enabled={enabled}
      paymentType="CHAPS Intl"
      onFeeChange={onFeeChange}
      otherFees={data.otherFees}
      outgoingFees={data.outgoingFees}
      incomingFees={data.incomingFees}
      exchangeFees={data.exchangeFees}
      onEnabledChange={onEnabledChange}
      onCreateOfferLetter={onCreateOfferLetter}
      onRegisterResetCallback={onRegisterResetCallback}
    />
  );
};

export default ChapsIntl;

