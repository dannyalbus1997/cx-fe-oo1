"use client";

import React from "react";
import { Grid2 } from "@mui/material";
import { motion } from "framer-motion";
import TransactionCard from "./transaction-card";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import useMonthlyTransactionsCard from "./use-monthly-transactions-card";
import { getTransactionCardsData } from "./monthly-transactions-card.data";
import type { MonthlyTransactionsCardProps } from "./monthly-transactions-card.interface";
import { CommonCard, BoxLayout, StackLayout, CustomTypography, RhfSelect, RhfDatePicker, FormProvider as CustomFormProvider } from "@root/components";

const MonthlyTransactionsCard: React.FC<MonthlyTransactionsCardProps> = ({
  companyId,
  onMonthChange,
  month: monthProp,
  total: totalProp,
  onCurrencyChange,
  debits: debitsProp,
  credits: creditsProp,
  currencyCode: currencyCodeProp,
}) => {
  const {
    methods,
    credits,
    debits,
    total,
    formatCurrency,
  } = useMonthlyTransactionsCard({
    companyId,
    currencyCode: currencyCodeProp,
    month: monthProp,
    onCurrencyChange,
    onMonthChange,
  });

  const finalCredits = creditsProp || credits;
  const finalDebits = debitsProp || debits;
  const finalTotal = totalProp || total;

  const transactionCards = getTransactionCardsData(
    formatCurrency(finalCredits),
    formatCurrency(finalDebits),
    formatCurrency(finalTotal)
  );

  return (
    <BoxLayout
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        ease: "easeOut"
      }}
      whileHover={{
        scale: 1.01,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
    >
      <CommonCard
        customStyles={{
          width: "100%",
          bgcolor: "common.white",
          transition: "box-shadow 0.3s ease",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
          "&:hover": {
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
          },
        }}
      >
        <CustomFormProvider methods={methods}>
          <StackLayout spacing={2}>
            <Grid2 container spacing={2}>
              <Grid2 size={{ xs: 12, sm: 6 }}>
                <CustomTypography variant="textLgBold" color="grayscale.800">
                  Monthly Transactions
                </CustomTypography>
              </Grid2>

              <Grid2 size={{ xs: 12, sm: 6 }}>
                <StackLayout
                  direction="row"
                  spacing={1}
                  justifyContent="flex-end"
                  customStyles={{
                    "@media (max-width: 452px)": {
                      flexWrap: "wrap",
                    },
                  }}
                >
                  <BoxLayout customStyles={{ minWidth: 100 }}>
                    <RhfSelect
                      name="currencyCode"
                      options={["GBP", "EUR"]}
                      size="small"
                      endIcon={<ArrowDropDownIcon />}
                    />
                  </BoxLayout>
                  <BoxLayout customStyles={{ minWidth: 150 }}>
                    <RhfDatePicker
                      name="month"
                      monthYearOnly
                      size="small"
                    />
                  </BoxLayout>
                </StackLayout>
              </Grid2>
            </Grid2>

            <Grid2 container spacing={2}>
              {transactionCards.map((card) => (
                <Grid2 key={card.label} size={{ xxs: 12, sm: 6, md: 4, lg: 6, xl: 4 }}>
                  <TransactionCard
                    label={card.label}
                    amount={card.amount}
                    Icon={card.Icon}
                    bgcolor={card.bgcolor}
                  />
                </Grid2>
              ))}
            </Grid2>
          </StackLayout>
        </CustomFormProvider>
      </CommonCard>
    </BoxLayout>
  );
};

export default MonthlyTransactionsCard;
