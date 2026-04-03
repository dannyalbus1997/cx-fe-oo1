"use client";
import React from "react";
import { Box, Typography, Chip, Grid2 } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRightIcon, EthereumCircleIcon, EuroCircleIcon, PoundCircleIcon } from "@root/images";
import { CommonDivider } from "@root/components";

type Account = {
  id: string;
  name: string;
  maskedNumber: string;
  balance: string;
  status: "Active" | "Inactive";
};

type CurrencyAccount = {
  currency: "GBP" | "EUR" | "USDC";
  icon: any;
  totalAccounts: number;
  totalBalance: string;
  percentageChange: string;
  accounts: Account[];
};

const ACCOUNTS_DATA: CurrencyAccount[] = [
  {
    currency: "GBP",
    icon: PoundCircleIcon,
    totalAccounts: 3,
    totalBalance: "£443,560.00",
    percentageChange: "+1.35%",
    accounts: [
      {
        id: "1",
        name: "Main Account",
        maskedNumber: "*******5276",
        balance: "£543321.00",
        status: "Active",
      },
        {
          id: "2",
          name: "Second Account",
          maskedNumber: "*******5276",
          balance: "£543321.00",
          status: "Active",
        },
        {
          id: "3",
          name: "Third Account",
          maskedNumber: "*******5276",
          balance: "£543321.00",
          status: "Active",
        },
        {
          id: "4",
          name: "Fourth Account",
          maskedNumber: "*******5276",
          balance: "£543321.00",
          status: "Active",
        },
        {
          id: "5",
          name: "Fifth Account",
          maskedNumber: "*******5276",
          balance: "£543321.00",
          status: "Active",
        },
        {
          id: "6",
          name: "Sixth Account",
          maskedNumber: "*******5276",
          balance: "£543321.00",
          status: "Active",
        },
        {
          id: "7",
          name: "Seventh Account",
          maskedNumber: "*******5276",
          balance: "£543321.00",
          status: "Active",
        },
        {
          id: "8",
          name: "Eighth Account",
          maskedNumber: "*******5276",
          balance: "£543321.00",
          status: "Active",
        },
    ],
  },
  {
    currency: "EUR",
    icon: EuroCircleIcon,
    totalAccounts: 2,
    totalBalance: "€734,560.00",
    percentageChange: "+1.35%",
    accounts: [
      {
        id: "1",
        name: "Main Account",
        maskedNumber: "*******5276",
        balance: "€543321.00",
        status: "Active",
      },
      {
        id: "2",
        name: "Business Account",
        maskedNumber: "*******5276",
        balance: "€543321.00",
        status: "Inactive",
      },
      {
        id: "3",
        name: "Third Account",
        maskedNumber: "*******5276",
        balance: "€543321.00",
        status: "Active",
      },
      {
        id: "4",
        name: "Fourth Account",
        maskedNumber: "*******5276",
        balance: "€543321.00",
        status: "Active",
      },
      {
        id: "5",
        name: "Fifth Account",
        maskedNumber: "*******5276",
        balance: "€543321.00",
        status: "Active",
      },
      {
        id: "6",
        name: "Sixth Account",
        maskedNumber: "*******5276",
        balance: "€543321.00",
        status: "Active",
      },
    ],
  },
  {
    currency: "USDC",
    icon: EthereumCircleIcon,
    totalAccounts: 5,
    totalBalance: "1,086,642 USDC",
    percentageChange: "+1.35%",
    accounts: [
      {
        id: "1",
        name: "Main Account",
        maskedNumber: "*******5276",
        balance: "543321.00 USDC",
        status: "Active",
      },
      {
        id: "2",
        name: "Second Account",
        maskedNumber: "*******5276",
        balance: "543321.00 USDC",
        status: "Active",
      },
      {
        id: "3",
        name: "Second Account",
        maskedNumber: "*******5276",
        balance: "543321.00 USDC",
        status: "Active",
      },
      {
        id: "4",
        name: "Second Account",
        maskedNumber: "*******5276",
        balance: "543321.00 USDC",
        status: "Active",
      },
      {
        id: "5",
        name: "Second Account",
        maskedNumber: "*******5276",
        balance: "543321.00 USDC",
        status: "Active",
      },
      {
        id: "6",
        name: "Second Account",
        maskedNumber: "*******5276",
        balance: "543321.00 USDC",
        status: "Active",
      },
      {
        id: "7",
        name: "Second Account",
        maskedNumber: "*******5276",
        balance: "543321.00 USDC",
        status: "Active",
      },
    ],
  },
];

const MyAccounts = () => {

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: 0.1,
        ease: "easeOut",
      }}
      sx={{
        p: 2,
        bgcolor: "common.white",
        borderRadius: "16px",
      }}
    >
      <Typography
        component={motion.span}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2, ease: "easeOut" }}
        variant="textLgBold"
        sx={{ color: "grayscale.800" }}
      >
        My Accounts
      </Typography>

      <Grid2 container spacing={1.5} mt={"16px"}>
        {ACCOUNTS_DATA.map((currencyAccount, index) => (
          <Grid2 key={currencyAccount.currency} size={{ xxs: 12, md: 6, xl: 4  }}>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.4, 
                delay: 0.3 + index * 0.05, 
                ease: "easeOut" 
              }}
              whileHover={{
                scale: 1.03,
                y: -8,
                transition: {
                  duration: 0.3,
                  ease: "easeOut",
                },
              }}
            >
              <Box
                sx={{
                  bgcolor: "common.white",
                  borderRadius: "12px",
                  border: "1px solid",
                  borderColor: "grayscale.300",
                  py: {xs: 1.5, sm: 1.5, xl: 2},
                  px: {xs: 1.5, sm: 1, lg: 1.5},
                  display: "flex",
                  flexDirection: "column",
                  gap: {xs: 1, md: 2, sm: 1, lg: 2, xl: 2},
                  boxShadow: "0px 1px 2px rgba(16, 24, 40, 0.05)",
                  height: {xs: "auto",  md: "410px", sm: "auto", lg: "300px", xl: "300px"},  
                  // height: "100%",
                }}
              >
              {/* Card Header */}
              <Box sx={{ display: "flex", flexDirection: {xs: "column", sm: "row"}, justifyContent: "space-between", gap: 2 }}>
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                  {/* Currency Icon */}
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      bgcolor: "primary.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={currencyAccount.icon}
                      alt={currencyAccount.currency}
                      width={32}
                      height={32}
                      style={{ objectFit: "contain" }}
                    />
                  </Box>

                  {/* Currency Code & Account Count */}
                  <Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: {xs: 0.5 }, mt: {xs: 0.3} }}>
                      <Typography
                        variant="textLgMedium"
                        sx={{ color: "primary.800", lineHeight: {xs: "16px", sm: "18px", md: "20px", lg: "22px", xl: "24px"} }}
                      >
                        {currencyAccount.currency}
                      </Typography>
                      <Chip
                        label={`${currencyAccount.accounts.length} Accounts`}
                        size="small"
                        sx={{
                          height: "10px",
                          fontSize: "11px",
                          fontWeight: 500,
                          bgcolor: "white",
                          border: "1px solid",
                          py:"8px",
                          px:"2px",
                          borderColor: "grayscale.200",
                          color: "grayscale.600",
                          "& .MuiChip-label": {
                            py:"10px",
                            px:"6px",
                          },
                        }}
                      />
                    </Box>
                    {/* Percentage Change */}
                    <Chip
                      icon={
                        <Image
                          src={ArrowUpRightIcon}
                          alt="Arrow Up"
                          width={12}
                          height={12}
                        />
                      }
                      label={currencyAccount.percentageChange}
                      size="small"
                      sx={{
                        height: "20px",
                        fontSize: "11px",
                        fontWeight: 500,
                        bgcolor: "success.50",
                        color: "success.500",
                        border: "1px solid success.500",
                        "& .MuiChip-icon": {
                          color: "success.500",
                          marginLeft: "4px",
                        },
                        "& .MuiChip-label": {
                          px: 0.5,
                          py: 0,
                        },
                      }}
                    />
                  </Box>
                </Box>

                {/* Total Balance */}
                <Box sx={{display: "flex", flexDirection: "column", alignItems: "flex-end"}}>
                  <Typography
                    variant="textXs"
                    sx={{ color: "grayscale.400", textAlign: "right" }}
                  >
                    Total Balance
                  </Typography>
                  <Typography
                    variant="xsBold"
                    sx={{ color: "grayscale.800", fontSize: { xs: "18px", sm: "20px" } }}
                  >
                    {currencyAccount.totalBalance}
                  </Typography>
                </Box>
              </Box>

<CommonDivider customStyles={{ borderColor: "grayscale.200" }} />

              {/* Individual Accounts - Only show first 2 */}
              {(() => {
                const displayedAccounts = currencyAccount.accounts.slice(0, 2);
                const remainingCount = currencyAccount.accounts.length - displayedAccounts.length;
                
                return (
                  <>
                    <Grid2 container spacing={2}>
                      {displayedAccounts.map((account) => (
                        <Grid2 key={account.id} size={{ xxs: 12, lg: 6, xl: 6 }}>
                          <Box
                            sx={{
                              p: 1.5,
                              borderRadius: "8px",
                              border: "1px solid",
                              borderColor: "grayscale.300",
                              bgcolor: "common.white",
                              display: "flex",
                              flexDirection: "column",
                              gap: 0.5,
                              height: {xs: "auto",  md: "100px", sm: "auto", xl: "120px"},  
                            }}
                          >
                            {/* First Line: Account Name and Status Chip */}
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <Typography
                                variant="textSmMedium"
                                sx={{ color: "grayscale.800" }}
                              >
                                {account.name}
                              </Typography>
                              <Chip
                                label={account.status}
                                size="small"
                                sx={{
                                  height: "20px",
                                  fontSize: "10px",
                                  fontWeight: 500,
                                  bgcolor:
                                    account.status === "Active"
                                      ? "#D1FAE5"
                                      : "#FEE2E2",
                                  color:
                                    account.status === "Active"
                                      ? "#065F46"
                                      : "#991B1B",
                                  border: `1px solid ${
                                    account.status === "Active"
                                      ? "#10B981"
                                      : "#EF4444"
                                  }`,
                                  "& .MuiChip-label": {
                                    px: 1,
                                    py: 0,
                                  },
                                }}
                              />
                            </Box>
                            {/* Second Line: Masked Account Number */}
                            <Typography
                              variant="textXs"
                              sx={{ color: "grayscale.500" }}
                            >
                              {account.maskedNumber}
                            </Typography>
                            {/* Third Line: Account Balance */}
                            <Typography
                              variant="textMdBold"
                              sx={{ color: "grayscale.800" }}
                            >
                              {account.balance}
                            </Typography>
                          </Box>
                        </Grid2>
                      ))}
                    </Grid2>

                    {/* More Accounts Link - Show only if there are more than 2 accounts */}
                    {remainingCount > 0 && (
                      <Box
                        sx={{
                          textAlign: "center",
                          pt: 1,
                        }}
                      >
                        <Typography
                          variant="textSmMedium"
                          sx={{
                            color: "#7C3AED",
                            cursor: "pointer",
                            "&:hover": {
                              textDecoration: "underline",
                            },
                          }}
                        >
                          +{remainingCount} more {remainingCount === 1 ? "account" : "accounts"}
                        </Typography>
                      </Box>
                    )}
                  </>
                );
              })()}
              </Box>
            </motion.div>
          </Grid2>
        ))}
      </Grid2>
    </Box>
  );
};

export default MyAccounts;
