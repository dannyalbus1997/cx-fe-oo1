import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Fiat } from "./fiat";
import { Crypto } from "./crypto";
import { Grid2 } from "@mui/material";
import { motion } from "framer-motion";
import { AccountsAndWalletCards } from "./accounts-and-wallet-cards";
import { AccountsAndWalletGraph } from "./accounts-and-wallet-graph";
import Image from "next/image";
import {
  CheckCircleIcon,
} from "@root/components";
import {
  FiatTabIcon,
  CryptoTabIcon,
} from "@root/images";

const QUICK_ACTIONS: any[] = [
  {
    id: "fiat",
    title: "Fiat",
    description: "EUR - GBP",
    icon: FiatTabIcon,
    path: <Fiat />,
  },
  {
    id: "crypto",
    title: "Crypto",
    description: "ERC - TRC",
    icon: CryptoTabIcon,
    path: <Crypto />,
  },
];

const AccountAndWalletRequests = () => {
  const [currentTab, setCurrentTab] = useState(0);

  return (
    <>
      <Grid2
        container
        spacing={2}
        component={motion.div}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        sx={{ pt: { xs: 1, sm: 1.5, md: 1 }, pb: { xs: 1, sm: 2, md: 1 } }}
      >
        <Grid2 size={{ xs: 12, lg: 6 }}>
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <AccountsAndWalletCards />
          </Box>
        </Grid2>
        <Grid2 size={{ xs: 12, lg: 6 }}>
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <AccountsAndWalletGraph />
          </Box>
        </Grid2>
      </Grid2>

      <Box sx={{ mt: 4 }}>
        <Grid2 container spacing={2} mb={"16px"}>
          {QUICK_ACTIONS.map((action, index) => {
            const Icon = action.icon;
            const isSelected = currentTab === index;
            return (
              <Grid2 key={action.id} size={{ xxs: 12, sm: 6, lg: 2.3 }}>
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
                    onClick={() => setCurrentTab(index)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      py: 1.5,
                      px: 2,
                      borderRadius: 1.5,
                      bgcolor: "background.paper",
                      border: "1.5px solid",
                      borderColor: isSelected ? "primary.800" : "grayscale.100",
                      boxShadow: isSelected
                        ? "0px 8px 20px rgba(49, 46, 129, 0.15)"
                        : "0px 1px 2px rgba(16, 24, 40, 0.05)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        boxShadow: "0px 8px 20px rgba(49, 46, 129, 0.15)",
                        borderColor: isSelected ? "primary.800" : "primary.700",
                      },
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, width: "100%" }}>
                      <Box
                        sx={{
                          width: "48px",
                          height: "48px",
                          bgcolor: isSelected ? "primary.100" : "grayscale.50",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.3s ease",
                        }}
                      >
                        {typeof Icon === "function" ? (
                          <Icon
                            iconColor={isSelected ? "primary.800" : "grayscale.500"}
                            width="24px"
                            height="24px"
                          />
                        ) : (
                          <Image
                            src={Icon}
                            alt={action.title}
                            width={24}
                            height={24}
                            style={{
                              filter: isSelected ? "none" : "grayscale(100%) opacity(0.5)"
                            }}
                          />
                        )}
                      </Box>

                      <Box
                        sx={{ display: "flex", flexDirection: "column", gap: 0.2, flexGrow: 1 }}
                      >
                        <Typography variant="textMdBold" sx={{ color: "grayscale.950" }}>{action.title}</Typography>
                        <Typography variant="textSmMedium" sx={{ color: "grayscale.500" }}>
                          {action.description}
                        </Typography>
                      </Box>
                      {isSelected ? (
                        <CheckCircleIcon
                          iconColor="primary.800"
                          width="24px"
                          height="24px"
                        />
                      ) : (
                        <Box sx={{ width: "24px" }} />
                      )}
                    </Box>
                  </Box>
                </motion.div>
              </Grid2>
            );
          })}
        </Grid2>

        {currentTab === 0 ? <Fiat /> : <Crypto />}
      </Box>
    </>
  );
};

export default AccountAndWalletRequests;
