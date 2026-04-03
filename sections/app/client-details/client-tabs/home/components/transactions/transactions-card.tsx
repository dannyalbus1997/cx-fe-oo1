"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button as CustomButton } from "@root/components/buttons";
import { getTransactionsTableColumns } from "./transactions-card.data";
import type { TransactionsCardProps } from "./transactions-card.interface";
import { CommonCard, CustomTable, BoxLayout, StackLayout, CustomTypography, ContainerGridLayout, ItemGridLayout } from "@root/components";

const TransactionsCard: React.FC<TransactionsCardProps> = ({
  transactions = [],
  isLoading,
  onNavigateToAccountDetails,
}) => {
  const columns = getTransactionsTableColumns();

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
        <StackLayout spacing={2}>
          <ContainerGridLayout spacing={2}>
            <ItemGridLayout xs={12} sm={6}>
              <CustomTypography variant="textLgBold" color="grayscale.800">
                Transactions
              </CustomTypography>
            </ItemGridLayout>
            <ItemGridLayout
              xs={12}
              sm={6}
              customStyles={{
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <CustomButton
                variant="outlined"
                size="small"
                onClick={onNavigateToAccountDetails}
              >
                View Complete History
              </CustomButton>
            </ItemGridLayout>
          </ContainerGridLayout>

          <BoxLayout>
            <CustomTable
              columns={columns}
              data={transactions}
              isLoading={isLoading}
              isError={false}
              isSuccess={true}
              isFetching={false}
              isPagination={false}
            />
          </BoxLayout>
        </StackLayout>
      </CommonCard>
    </BoxLayout >
  );
};

export default TransactionsCard;
