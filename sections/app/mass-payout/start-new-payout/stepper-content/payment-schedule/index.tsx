"use client";
import React from "react";
import { Box } from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import ScheduleIcon from "@mui/icons-material/Schedule";
import { useFormContext } from "react-hook-form";
import SelectableOptionCard from "./selectable-option-card";
import StepperHeader from "../stepper-header";
import ScheduledPayment from "./scheduled-payment";

const PaymentSchedule = () => {
  const { watch, setValue } = useFormContext();
  const paymentSchedule = watch("paymentType") || "instantly";

  const paymentScheduleOptions = [
    {
      value: "instantly",
      label: "Send Instantly",
      icon: <BoltIcon sx={{ fontSize: "28px", color: "success.500" }} />,
      iconBgColor: "success.100",
    },
    {
      value: "later",
      label: "Schedule for Later",
      icon: <ScheduleIcon sx={{ fontSize: "28px", color: "secondary.500" }} />,
      iconBgColor: "secondary.100",
    },
  ];

  return (
    <Box>
      <StepperHeader
        title="Schedule Payment"
        subTitle="Choose when to process this mass payout"
      />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          alignItems: "center",
          margin: "0 auto",
          width: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: 3,
            justifyContent: "center",
            width: "100%",
            flexWrap: "wrap",
          }}
        >
          {paymentScheduleOptions.map((option) => (
            <SelectableOptionCard
              key={option.value}
              value={option.value}
              selectedValue={paymentSchedule}
              label={option.label}
              icon={option.icon}
              iconBgColor={option.iconBgColor}
              onClick={(value) => setValue("paymentType", value)}
            />
          ))}
        </Box>
      </Box>
      {paymentSchedule === "later" && <ScheduledPayment />}
    </Box>
  );
};

export default PaymentSchedule;
