"use client";
import React from "react";
import { Box, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";
import {
  SettingTrueCircleIcon,
} from "@root/components";
import Daily from "./daily";
import Weekly from "./weekly";
import Monthly from "./monthly";

const ScheduledPayment = () => {
  const { watch, setValue } = useFormContext();
  const paymentFrequency = watch("paymentFrequency") || "daily";

  const frequencyOptions = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
  ];

  return (
    <Box
      sx={{
        maxWidth: "676px",
        width: "100%",
        margin: "0 auto",
        border: "1px solid",
        borderColor: "grayscale.300",
        borderRadius: "12px",
        mt: "24px",
      }}
    >
      <Box
        sx={{
          p: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "grayscale.50",
          borderRadius: "12px 12px 0 0",
        }}
      >
        <Typography
          variant="textLgBold"
          sx={{
            color: "grayscale.700",
          }}
        >
          Scheduled Payment
        </Typography>
        <Typography
          variant="textSm"
          sx={{
            color: "grayscale.400",
          }}
        >
          Set up one-time or recurring payments
        </Typography>
      </Box>

      <Box sx={{ p: "24px" }}>
        <Box
          sx={{
            mb: 4,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: { xs: "flex-start", md: "space-between" },
            alignItems: { xs: "flex-start", md: "center" },
            gap: 2,
          }}
        >
          <Typography
            variant="textMdBold"
            sx={{
              color: "grayscale.700",
            }}
          >
            Payment Frequency
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 1,
              flexWrap: { xs: "wrap", sm: "nowrap" },
            }}
          >
            {frequencyOptions.map((option) => {
              const isSelected = paymentFrequency === option.value;
              return (
                <Box
                  key={option.value}
                  onClick={() => setValue("paymentFrequency", option.value)}
                  sx={{
                    borderRadius: "9px",
                    border: isSelected ? "1px solid" : "none",
                    borderColor: isSelected ? "success.main" : "none",
                    bgcolor: isSelected ? "success.100" : "common.white",
                    color: isSelected ? "success.main" : "grayscale.500",
                    fontWeight: 600,
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    p: "6px 10px",
                  }}
                >
                  {option.label}
                </Box>
              );
            })}
          </Box>
        </Box>

        {paymentFrequency === "daily" && <Daily />}
        {paymentFrequency === "weekly" && <Weekly />}
        {paymentFrequency === "monthly" && <Monthly />}

        <Box
          sx={{
            bgcolor: "success.100",
            borderRadius: "6px",
            p: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            border: "1px solid",
            borderColor: "success.500",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <SettingTrueCircleIcon
              iconColor="success.500"
              width="24px"
              height="24px"
            />
            <Typography
              variant="textSmBold"
              sx={{
                color: "grayscale.800",
              }}
            >
              Sufficient Balance
            </Typography>
          </Box>

          <Typography
            variant="textSm"
            sx={{
              color: "grayscale.500",
            }}
          >
            Your account has € 215100.00 available.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ScheduledPayment;
