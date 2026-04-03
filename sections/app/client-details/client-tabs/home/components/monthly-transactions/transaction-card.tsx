"use client";

import React from "react";
import { Card } from "@mui/material";
import Image from "next/image";
import { motion } from "framer-motion";
import { BoxLayout, StackLayout, CustomTypography } from "@root/components";
import type { TransactionCardProps } from "./monthly-transactions-card.interface";

const TransactionCard: React.FC<TransactionCardProps> = ({
  Icon,
  label,
  amount,
  bgcolor,
}) => {
  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.3,
        ease: "easeOut"
      }}
      whileHover={{
        scale: 1.05,
        y: -4,
        transition: {
          duration: 0.2,
          ease: "easeOut",
        },
      }}
      sx={{
        p: 1,
        bgcolor: bgcolor,
        borderRadius: "18px",
        width: "100%",
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
        transition: "box-shadow 0.3s ease",
        "&:hover": {
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)",
        },
      }}
    >
      <StackLayout spacing={1}>
        <StackLayout direction="row" spacing={1} alignItems="center">
          <Image src={Icon} alt="credit" width={70} height={70} />
          <BoxLayout customStyles={{ display: "flex", flexDirection: "column" }}>
            <CustomTypography variant="textMd" color="grayscale.600">
              {label}
            </CustomTypography>
            <CustomTypography
              variant={"smBold"}
              customStyles={{
                color: "grayscale.800",
                typography: {
                  xxs: "xlBold",
                  xs: "smBold",
                  sm: "smBold",
                },
              }}
            >
              {amount}
            </CustomTypography>
          </BoxLayout>
        </StackLayout>
      </StackLayout>
    </Card>
  );
};

export default TransactionCard;

