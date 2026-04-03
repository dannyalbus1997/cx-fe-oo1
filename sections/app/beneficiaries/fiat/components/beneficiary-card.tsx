"use client";

import AddIcon from "@mui/icons-material/Add";
import BusinessIcon from "@mui/icons-material/Business";
import PersonIcon from "@mui/icons-material/Person";
import { Box, Button, Card, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import AccountItem from "./account-item";

interface Account {
  id: string | null;
  accountFriendlyName?: string;
  currencyCode?: string;
  iban?: string;
  bic?: string;
  accountNumber?: string;
  createdAt?: string;
  paymentMethods?: string[];
}

interface Beneficiary {
  id: string;
  name: string;
  type: string;
  currency: string[];
  accounts: Account[];
}

interface BeneficiaryCardProps {
  beneficiary: Beneficiary;
  index: number;
  onMenuOpen: (event: React.MouseEvent<HTMLElement>, beneficiaryId: string, accountId?: string | null) => void;
}

const BeneficiaryCard = ({ beneficiary, index, onMenuOpen }: BeneficiaryCardProps) => {
  const router = useRouter();

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.2 + index * 0.1,
        ease: "easeOut",
      }}
      whileHover={{
        scale: 1.03,
        y: -8,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
      sx={{
        borderRadius: "12px",
        bgcolor: "common.white",
        border: "1px solid",
        borderColor: "grayscale.200",
        height: "auto",
        width: "100%",
        maxWidth: 886,
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
        transition: "box-shadow 0.3s ease, border-color 0.3s ease",
        "&:hover": {
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
          borderColor: "primary.300",
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          p: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "10%",
              bgcolor: "primary.50",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {(beneficiary.type?.toLowerCase() === "individual" || beneficiary.type === "Individual") ? (
              <PersonIcon
                sx={{ color: "primary.800", fontSize: 28 }}
              />
            ) : (
              <BusinessIcon
                sx={{ color: "primary.800", fontSize: 28 }}
              />
            )}
          </Box>
          <Box>
            {beneficiary.name && (
              <Typography variant="textLgMedium" color="grayscale.900">
                {beneficiary.name}
              </Typography>
            )}

            {beneficiary.type && (
              <Typography
                variant="textMd"
                color="grayscale.500"
                sx={{ display: "block" }}
              >
                {beneficiary.type}
              </Typography>
            )}
          </Box>
        </Box>
      </Box>

      {/* Accounts Section - Show all accounts */}
      {beneficiary.accounts && beneficiary.accounts.length > 0 && (
        <Box
          sx={{
            borderTop: "1px solid",
            borderBottom: "1px solid",
            borderColor: "grayscale.200",
            mx: 2,
          }}
        >
          {beneficiary.accounts.map((account: Account, accountIndex: number) => (
            <AccountItem
              key={account?.id ?? accountIndex}
              account={account}
              accountIndex={accountIndex}
              totalAccounts={beneficiary.accounts.length}
              onMenuOpen={onMenuOpen}
              beneficiaryId={beneficiary.id}
            />
          ))}
        </Box>
      )}

      {/* Add Account */}
      <Box sx={{ p: 2 }}>
        <Button
          startIcon={<AddIcon sx={{ fontSize: 20 }} />}
          className="add-account-button"
          onClick={() => router.push(`${paths.beneficiary.add}?beneficiaryId=${beneficiary.id}`)}
          sx={{
            color: "#070C0A",
            textTransform: "none",
            fontSize: "14px",
            fontWeight: 400,
            "&:hover": {
              bgcolor: "grayscale.50",
            },
          }}
        >
          {beneficiary.accounts?.length ? "Add Another Account" : "Add Account"}
        </Button>
      </Box>
    </Card>
  );
};

export default BeneficiaryCard;

 