"use client";

import React from "react";

import PaymentTypeTabContent from "../../components/payment-type-tab-content";
import type { SwiftProps } from "./swift.interface";

const SwiftTab = ({
  data,
  enabled,
  onFeeChange,
  onEnabledChange,
  onCreateOfferLetter,
  onRegisterResetCallback,
}: SwiftProps) => {
  return (
    <PaymentTypeTabContent
      enabled={enabled}
      paymentType="SWIFT"
      onFeeChange={onFeeChange}
      otherFees={data.otherFees}
      incomingFees={data.incomingFees}
      exchangeFees={data.exchangeFees}
      outgoingFees={data.outgoingFees}
      onEnabledChange={onEnabledChange}
      onCreateOfferLetter={onCreateOfferLetter}
      onRegisterResetCallback={onRegisterResetCallback}
    />
  );
};

export default SwiftTab;