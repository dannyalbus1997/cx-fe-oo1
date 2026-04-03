

"use client";

import React, { useMemo } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import { BeneficieriesIcon } from "@root/images";
import Image from "next/image";
import type { BeneficiaryFormData } from "../use-add-beneficiaries";

const PAYMENT_METHOD_DISPLAY_NAMES: Record<string, string> = {
  FASTER_PAYMENTS: "Faster Payments",
  SEPA: "SEPA",
};

interface DoneProps {
  onMakePayment?: () => void | Promise<void>;
  onClose?: () => void;
  onBack?: () => void;
  isSubmitting?: boolean;
  formData?: BeneficiaryFormData;
}

const Done = ({ formData }: DoneProps) => {
  const router = useRouter();

  const paymentTypes = useMemo(() => {
    if (!formData?.paymentMethod || !Array.isArray(formData.paymentMethod)) {
      return ["Faster Payments"];
    }
    return formData.paymentMethod.map(
      (method) => PAYMENT_METHOD_DISPLAY_NAMES[method] || method
    );
  }, [formData]);

  const handleClose = () => {
    router.push(paths.beneficiary.base);
  };

  return (
    <Box
      sx={{
        width: { xs: "100%", sm: "480px", md: "480px" },
        maxWidth: "480px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        borderRadius: "25px",
        padding: { xs: "12px", sm: "16px", md: "16px" },
        bgcolor: "common.white",
        margin: "auto",
        gap: 1,
      }}
    >
      <Box>
        <Image
          src={BeneficieriesIcon}
          alt="BeneficieriesIcon"
          width={91}
          height={91}
        />
      </Box>

      <Typography variant="smBold" color="grayscale.500" sx={{ color: "#1A1C1E" }}>
        Beneficiary Created
      </Typography>

      <Typography variant="textMd">
        The beneficiary can receive the following types of payments:
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: { xs: 1, sm: 1.5, md: 1.5 },
          justifyContent: "center",
          width: "100%",
        }}
      >
        {paymentTypes.map((type) => (
          <Box
            key={type}
            sx={{
              border: "1px solid",
              borderColor: "primary.800",
              backgroundColor: "common.white",
              color: "#312E81",
              padding: { xs: "3px 8px", sm: "4px 12px", md: "4px 12px" },
              borderRadius: "28px",
            }}
          >
            <Typography
              variant="textXsMedium"
              color="primary.800"
            >
              {type}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          width: "100%",
          mt: { xs: 2, sm: 3, md: 3 },
          mb: { xs: 2, sm: 3, md: 3 },
          display: "flex",
          gap: 2,
          justifyContent: "center",
          flexDirection: { xs: "column", sm: "row" },
        }}
      >
        <Button
          variant="outlined"
          onClick={handleClose}
          sx={{
            width: { xs: "100%", sm: "180px", md: "180px" },
            minWidth: { xs: "100%", sm: "180px", md: "180px" },
            borderColor: "grayscale.800",
            color: "grayscale.800",
            "&:hover": {
              borderColor: "grayscale.900",
              backgroundColor: "grayscale.50",
            },
          }}
        >
          Close
        </Button>
        <Button
          variant="contained"
          onClick={() => { router.push(paths.makePayment) }}
          sx={{
            width: { xs: "100%", sm: "180px", md: "180px" },
            minWidth: { xs: "100%", sm: "180px", md: "180px" },
            backgroundColor: "grayscale.800",
            color: "common.white",
            "&:hover": {
              backgroundColor: "grayscale.900",
            },
          }}
        >
          Make Payment
        </Button>
      </Box>
    </Box>
  );
};

export default Done;
