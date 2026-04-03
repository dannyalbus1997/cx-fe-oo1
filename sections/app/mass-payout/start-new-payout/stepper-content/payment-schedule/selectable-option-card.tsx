"use client";
import React from "react";
import type { SxProps, Theme } from "@mui/material";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import CheckIcon from "@mui/icons-material/Check";

export interface SelectableOptionCardProps {
  value: string;
  selectedValue: string;
  label: string;
  icon: React.ReactNode;
  iconBgColor?: string;
  onClick: (value: string) => void;
  selectedWidth?: string;
  unselectedWidth?: string;
  selectedHeight?: string;
  unselectedHeight?: string;
  selectedBorderColor?: string;
  unselectedBorderColor?: string;
  sx?: SxProps<Theme>;
}

const SelectableOptionCard: React.FC<SelectableOptionCardProps> = ({
  value,
  selectedValue,
  label,
  icon,
  iconBgColor = "success.100",
  onClick,
  selectedBorderColor = "primary.800",
  unselectedBorderColor = "grayscale.300",
  sx,
}) => {
  const isSelected = selectedValue === value;

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.3, 
        ease: "easeOut" 
      }}
      whileHover={{
        scale: 1.03,
        y: -4,
        transition: {
          duration: 0.2,
          ease: "easeOut",
        },
      }}
      onClick={() => onClick(value)}
      sx={{
        borderRadius: "12px",
        width: "100%",
        maxWidth: "326px",
        border: "1px solid",
        borderColor: isSelected ? selectedBorderColor : unselectedBorderColor,
        padding: "24px",
        display: "flex",
        alignItems: "center",
        gap: 2,
        position: "relative",
        bgcolor: "common.white",
        cursor: "pointer",
        boxShadow: isSelected ? "0 4px 20px rgba(0, 0, 0, 0.08)" : "0 2px 8px rgba(0, 0, 0, 0.05)",
        transition: "box-shadow 0.3s ease, border-color 0.3s ease",
        "&:hover": {
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
          borderColor: isSelected ? selectedBorderColor : "primary.400",
        },
        ...sx,
      }}
    >
      {/* Icon - Left */}
      <Box
        sx={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          bgcolor: iconBgColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>

      {/* Text - Center */}
      <Typography
        variant="textSmMedium"
        color="grayscale.900"
        sx={{ flex: 1 }}
      >
        {label}
      </Typography>

      {/* Checkmark - Right */}
      {isSelected ? (
        <Box
          sx={{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            bgcolor: selectedBorderColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <CheckIcon
            sx={{
              fontSize: "16px",
              color: "common.white",
            }}
          />
        </Box>
      ) : (
        <Box
          sx={{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            border: "1px solid",
            borderColor: "grayscale.300",
            bgcolor: "common.white",
            flexShrink: 0,
          }}
        />
      )}
    </Box>
  );
};

export default SelectableOptionCard;

