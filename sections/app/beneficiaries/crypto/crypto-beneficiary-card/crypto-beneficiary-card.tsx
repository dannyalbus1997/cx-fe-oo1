"use client";

import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import type { CryptoBeneficiaryCardProps } from "../crypto-beneficiary.interface";
import type { CryptoWalletAccount } from "../crypto-beneficiary.interface";
import {
  ChipStatus,
  CommonCard,
  CommonDivider,
  DropdownButton,
} from "@root/components";
import { Box, Typography } from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

const WalletItem = ({
  displayName,
  wallet,
  onDeleteWallet,
  onViewWallet,
}: {
  displayName: string;
  wallet: CryptoWalletAccount;
  onDeleteWallet: (walletId: string) => void;
  onViewWallet: (walletId: string) => void;
}) => {
  const router = useRouter();

  // Handle both API format (createdAt) and legacy format (dateAdded)
  const dateValue = wallet.dateAdded ?? wallet.createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid()
      ? dayjs(dateValue).format("DD/MM/YYYY")
      : (dateValue ?? "");

  // Handle both API format (coin) and legacy format (assetSymbol)
  const assetSymbol = wallet.coin ?? wallet.assetSymbol ?? "";

  const dropdownOptions = [
    {
      id: "view",
      title: "View",
      handleClick: (closeMenu?: () => void) => {
        closeMenu?.();
        onViewWallet(wallet.id);
      },
    },
    {
      id: "delete",
      title: "Delete",
      handleClick: (closeMenu?: () => void) => {
        closeMenu?.();
        onDeleteWallet(wallet.id);
      },
    },
    {
      id: "make-payment",
      title: "Make Payment",
      handleClick: (closeMenu?: () => void) => {
        closeMenu?.();
        router.push(paths.crypto());
      },
    },
  ];

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            flexWrap: "wrap",
          }}
        >
          <Typography variant="textMdMedium" color="grayscale.900">
            {displayName}
          </Typography>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            <ChipStatus
              label={assetSymbol}
              size="small"
              type="info"
              sx={{ padding: "6px 12px", height: 24 }}
            />
            <ChipStatus
              label={wallet.network}
              size="small"
              type="inherit"
              sx={{ padding: "6px 12px", height: 24 }}
            />
          </Box>
        </Box>

        <DropdownButton
          dropdownOptions={dropdownOptions}
          btnVariant="text"
          color="inherit"
          endIcon={<MoreVertIcon />}
          dropdownName=""
        />
      </Box>

      <Box
        display="flex"
        gap={{ xs: 1.5, sm: 1.5, md: 2, lg: 4.2 }}
        alignItems="center"
        justifyContent="space-between"
      >
        <Typography variant="textSm" color="grayscale.700">
          <Box component="span" sx={{ fontWeight: 500 }}>
            Wallet Address:
          </Box>{" "}
          {wallet.walletAddress}
        </Typography>

        <Typography variant="textMd" color="grayscale.500">
          <Box component="span" sx={{ fontWeight: 500 }}>
            Date Added:
          </Box>{" "}
          {formattedDate}
        </Typography>
      </Box>
    </Box>
  );
};

export const CryptoBeneficiaryCard = (props: CryptoBeneficiaryCardProps) => {
  const { beneficiary, onAddAnotherWallet, onDeleteWallet, onViewWallet } =
    props;

  // Handle both API format (firstName/lastName) and legacy format (name)
  const displayName =
    beneficiary.name ??
    `${beneficiary.firstName ?? ""} ${beneficiary.lastName ?? ""}`.trim();

  return (
    <CommonCard
      customStyles={{
        p: 1.6,
      }}
    >
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              bgcolor: "primary.50",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <PersonOutlineIcon
              sx={{
                color: "primary.800",
                fontSize: 26,
              }}
            />
          </Box>

          <Typography variant="textLgMedium" color="grayscale.900">
            {displayName}
          </Typography>
        </Box>
        <CommonDivider my={1.6} />
      </Box>

      {beneficiary.wallets.length > 0 && (
        <Box display="flex" flexDirection="column" gap={2}>
          {beneficiary.wallets.map((wallet, index) => (
            <Box key={wallet.id ?? index}>
              <WalletItem
              displayName={displayName}
                wallet={wallet}
                onDeleteWallet={onDeleteWallet}
                onViewWallet={onViewWallet}
              />
              {index < beneficiary.wallets.length - 1 && (
                <CommonDivider my={1.6} />
              )}
            </Box>
          ))}
        </Box>
      )}

      <Box>
        <Button
          startIcon={<AddIcon sx={{ fontSize: 18 }} />}
          variant="text"
          color="inherit"
          onClick={() => onAddAnotherWallet(beneficiary.id)}
          sx={{paddingLeft:0}}
        >
          Add Another Wallet
        </Button>
      </Box>
    </CommonCard>
  );
};
