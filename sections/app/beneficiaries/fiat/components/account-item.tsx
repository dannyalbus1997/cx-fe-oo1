"use client";

import { Box, IconButton, Typography } from "@mui/material";
import dayjs from "dayjs";
import MoreVertIcon from "@mui/icons-material/MoreVert";

interface AccountItemProps {
  account: {
    id: string | null;
    accountFriendlyName?: string;
    currencyCode?: string;
    iban?: string;
    bic?: string;
    accountNumber?: string;
    createdAt?: string;
    paymentMethods?: string[];
    paymentMethodSlugs?: string[];
  };
  accountIndex: number;
  totalAccounts: number;
  onMenuOpen: (event: React.MouseEvent<HTMLElement>, beneficiaryId: string, accountId?: string | null) => void;
  beneficiaryId: string;
}

const AccountItem = ({
  account,
  accountIndex,
  totalAccounts,
  onMenuOpen,
  beneficiaryId,
}: AccountItemProps) => {
  const formatDate = (date: string | null | undefined) => {
    if (!date) return "";
    const d = dayjs(date);
    return d.isValid() ? d.format("DD/MM/YYYY") : String(date);
  };

  return (
    <Box
      sx={{
        py: 2,
        borderBottom: accountIndex < totalAccounts - 1 ? "1px solid" : "none",
        borderColor: "grayscale.200",
      }}
    >
      {/* Account Name and Tags */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            alignItems: "center",
            flex: 1,
          }}
        >
          {account.accountFriendlyName && (
            <Typography
              variant="textMdMedium"
              color="grayscale.900"
              sx={{ mr: 1 }}
            >
              {account.accountFriendlyName}
            </Typography>
          )}

          {account.currencyCode && (
            <Typography
              variant="textSm"
              color="grayscale.500"
              sx={{
                borderRadius: "4px",
                border: "1px solid",
                borderColor: "grayscale.200",
                px: 1.5,
                py: 0.5,
                display: "inline-flex",
                alignItems: "center",
                backgroundColor: "grayscale.100",
              }}
            >
              {account.currencyCode}
            </Typography>
          )}

          {account.currencyCode && (account.paymentMethodSlugs?.length ?? account.paymentMethods?.length ?? 0) > 0 && (
            <Box
              sx={{
                width: "1px",
                height: 24,
                backgroundColor: "grayscale.300",
                alignSelf: "center",
              }}
            />
          )}

          {/* Payment method names (e.g. FASTER_PAYMENTS, SWIFT, SEPA) */}
          {account.paymentMethods && account.paymentMethods.length > 0 && (
            <>
              {account.paymentMethods.map((method: string, index: number) => (
                <Typography
                  key={index}
                  variant="textSm"
                  color="grayscale.500"
                  sx={{
                    borderRadius: "4px",
                    border: "1px solid",
                    borderColor: "grayscale.200",
                    px: 1.5,
                    py: 0.5,
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  {method}
                </Typography>
              ))}
            </>
          )}
          {/* Fallback: slugs when names not available */}
          {(!account.paymentMethods || account.paymentMethods.length === 0) &&
            account.paymentMethodSlugs &&
            account.paymentMethodSlugs.length > 0 && (
              <>
                {account.paymentMethodSlugs.map((slug: string, index: number) => (
                  <Typography
                    key={index}
                    variant="textSm"
                    color="grayscale.500"
                    sx={{
                      borderRadius: "4px",
                      border: "1px solid",
                      borderColor: "grayscale.200",
                      px: 1.5,
                      py: 0.5,
                      display: "inline-flex",
                      alignItems: "center",
                    }}
                  >
                    {slug}
                  </Typography>
                ))}
              </>
            )}
        </Box>
        <IconButton
          size="small"
          onClick={(e) => onMenuOpen(e, beneficiaryId, account?.id ?? undefined)}
          sx={{
            color: "grayscale.600",
            "&:hover": {
              bgcolor: "grayscale.100",
            },
          }}
        >
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Account Details - Only show if data exists from backend */}
      {(account?.iban || account?.bic || account?.accountNumber || account?.createdAt) && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 1,
            alignItems: "center",
          }}
        >
          {account?.iban && (
            <Typography variant="textSm" color="grayscale.700">
              IBAN: {account.iban}
            </Typography>
          )}
          {account?.bic && (
            <Typography variant="textSm" color="grayscale.700">
              BIC: {account.bic}
            </Typography>
          )}
          {account?.accountNumber && (
            <Typography variant="textSm" color="grayscale.700">
              Account Number: {account.accountNumber}
            </Typography>
          )}
          {account?.createdAt && (
            <Typography
              variant="textMd"
              color="grayscale.500"
              sx={{ ml: "auto" }}
            >
              {formatDate(account.createdAt)}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};

export default AccountItem;
