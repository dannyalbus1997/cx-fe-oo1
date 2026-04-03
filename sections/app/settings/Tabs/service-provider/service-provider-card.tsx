import { CustomTypography, ChipStatus, CurrenciesIcon } from "@root/components";
import React from "react";
import { Box, Card, Stack, Button } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import PymentMethodsIcon from "@root/components/icons/PymentMethods";

export interface ServiceProviderCardProps {
  name: string;
  description: string;
  logo: any;
  currencies: string[];
  selectedCurrency: string;
  paymentMethods: Record<string, string[]>;
  onCurrencySelect?: (currency: string) => void;
  secondarySectionLabel?: string;
  secondarySectionIcon?: React.ReactNode;
}

const ServiceProviderCard: React.FC<ServiceProviderCardProps> = ({
  name,
  description,
  logo,
  currencies,
  selectedCurrency,
  paymentMethods,
  onCurrencySelect,
  secondarySectionLabel = "Payment Methods",
  secondarySectionIcon,
}) => {
  const currentPaymentMethods = paymentMethods[selectedCurrency] || [];

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        ease: "easeOut"
      }}
      whileHover={{
        scale: 1.02,
        y: -4,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
      sx={{
        p: "16px",
        borderRadius: "16px",
        bgcolor: "common.white",
        border: "1px solid",
        borderColor: "grayscale.300",
        position: "relative",
        height: "100%",
        cursor: "pointer",
        transition: "box-shadow 0.3s ease, border-color 0.3s ease",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
        "&:hover": {
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
          borderColor: "primary.300",
        },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { xs: "flex-end", md: "center" }, justifyContent: "space-between", gap: 1, mb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Image src={logo.src} width={48} height={48} alt={name} />
          <Box >
            <CustomTypography variant="textLgBold" color="grayscale.800">
              {name}
            </CustomTypography>
            <CustomTypography
              variant="textSmMedium"
              color="grayscale.500"
              sx={{ mb: 3 }}
            >
              {description}
            </CustomTypography>
          </Box>
        </Box>
        <ChipStatus
          label="Active"
          type="success"
          size="small"
          sx={{
            backgroundColor: "success.100",
            color: "success.600",
          }}
        />
      </Box>

      <Box sx={{ mb: 2 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 0.5,
          }}
        >
          <CurrenciesIcon />
          <CustomTypography variant="textSmMedium" color="grayscale.700">
            Currencies
          </CustomTypography>
        </Box>
        <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center" width="fit-content" mt={1}>
          {currencies.map((currency) => {
            const isSelected = currency === selectedCurrency;
            return (
              <Button
                key={currency}
                onClick={() => onCurrencySelect?.(currency)}
                sx={{
                  minWidth: "auto",
                  px: "12px",
                  py: "0px",
                  borderRadius: "28px",
                  bgcolor: isSelected ? "primary.800" : "common.white",
                  color: isSelected ? "common.white" : "grayscale.900",
                  border: `1px solid`,
                  textTransform: "none",
                  borderColor: "primary.800",
                  fontSize: "14px",
                  fontWeight: 600,
                  "&:hover": {
                    bgcolor: isSelected ? "primary.800" : "grayscale.50",
                    borderColor: isSelected ? "primary.800" : "grayscale.400",
                  },
                }}
              >
                {currency}
              </Button>
            );
          })}
        </Stack>
      </Box>

      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 0.5,
          }}
        >
          {secondarySectionIcon || <PymentMethodsIcon />}
          <CustomTypography variant="textSmMedium" color="grayscale.700">
            {secondarySectionLabel}
          </CustomTypography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "row", gap: 1, flexWrap: "wrap", alignItems: "center", width: "fit-content", mt: 1 }}>
          {currentPaymentMethods.map((method) => (
            <Box
              key={method}
              sx={{
                width: "fit-content",
                px: "12px",
                py: "0px",
                borderRadius: "20px",
                bgcolor: "common.white",
                color: "primary.800",
                border: "1px solid",
                borderColor: "primary.800",
                textTransform: "none",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              {method}
            </Box>
          ))}
        </Box>
      </Box>
    </Card>
  );
};

export default ServiceProviderCard;
