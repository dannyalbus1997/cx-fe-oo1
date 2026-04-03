"use client";
import React, { useRef, useState, useEffect } from "react";
import { TextField, Box } from "@mui/material";
import { useFormContext } from "react-hook-form";

interface OtpInputProps {
  name: string;
  length?: number;
}

const OtpInput: React.FC<OtpInputProps> = ({ name, length = 6 }) => {
  const { setValue, watch } = useFormContext();
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const otpValue = watch(name) || "";

  useEffect(() => {
    if (otpValue && otpValue.length === length) {
      const otpArray = otpValue.split("");
      setOtp(otpArray);
    } else if (!otpValue || otpValue === "") {
      setOtp(Array(length).fill(""));
    }
  }, [otpValue, length]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Only take the last character
    setOtp(newOtp);

    // Update form value
    const otpString = newOtp.join("");
    setValue(name, otpString, { shouldValidate: true });

    // Auto-focus next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, length);
    if (!/^\d+$/.test(pastedData)) return;

    const pastedArray = pastedData.split("");
    const newOtp = [...otp];

    for (let i = 0; i < length && i < pastedArray.length; i++) {
      newOtp[i] = pastedArray[i];
    }

    setOtp(newOtp);
    setValue(name, newOtp.join(""), { shouldValidate: true });

    // Focus the next empty input or the last one
    const nextIndex = Math.min(pastedArray.length, length - 1);
    inputRefs.current[nextIndex]?.focus();
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: { xs: 0.5, sm: 1 },
        justifyContent: "space-between",
        mb: 3,
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
        px: { xs: 1, sm: 0 },
      }}
    >
      {otp.map((digit, index) => (
        <TextField
          placeholder="-"
          key={index}
          inputRef={(el) => (inputRefs.current[index] = el)}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) =>
            handleKeyDown(index, e)
          }
          onPaste={handlePaste}
          inputProps={{
            maxLength: 1,
            style: {
              textAlign: "center",
              fontSize: "24px",
              fontWeight: 600,
              padding: "12px",
            },
          }}
          sx={{
            width: { xs: "40px", sm: "48px", md: "56px" },
            minWidth: { xs: "40px", sm: "48px", md: "56px" },
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
              "& fieldset": {
                borderColor: "grayscale.300",
              },
              "&:hover fieldset": {
                borderColor: "grayscale.400",
              },
              "&.Mui-focused fieldset": {
                borderColor: "primary.main",
                borderWidth: "2px",
              },
            },
            "& .MuiInputBase-input": {
              textAlign: "center",
              fontSize: { xs: "18px", sm: "20px", md: "24px" },
              padding: { xs: "8px", sm: "10px", md: "12px" },
            },
          }}
        />
      ))}
    </Box>
  );
};

export default OtpInput;

