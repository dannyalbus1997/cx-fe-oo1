"use client";

import { Box } from "@mui/material";
import { CommonCard, CustomSkeleton } from "@root/components";

/**
 * Reusable skeleton for crypto wallet view: wallet details card + current balance card.
 * Use when isLoading is true for ERC20/TRC20 tabs.
 */
export const CryptoWalletCardsSkeleton = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: "24px",
        mt: "24px",
      }}
    >
      <CommonCard customStyles={{ padding: "24px", flex: 1 }}>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          flexWrap="wrap"
          gap="16px"
          mb="24px"
        >
          <Box display="flex" alignItems="center" gap="12px">
            <CustomSkeleton variant="text" width={72} height={28} />
            <CustomSkeleton variant="rounded" width={56} height={24} />
          </Box>
          <CustomSkeleton variant="rounded" width={140} height={40} />
        </Box>
        <Box
          sx={{
            border: 1,
            borderColor: "grayscale.200",
            borderRadius: "12px",
            padding: "16px",
            backgroundColor: "grayscale.50",
          }}
        >
          <CustomSkeleton
            variant="text"
            width={120}
            height={20}
            customStyles={{ mb: "12px" }}
          />
          <CustomSkeleton variant="text" width={80} height={18} customStyles={{ mb: "4px" }} />
          <CustomSkeleton variant="text" width="100%" height={20} />
        </Box>
      </CommonCard>

      <CommonCard customStyles={{ padding: "24px", flex: 1 }}>
        <CustomSkeleton
          variant="text"
          width={120}
          height={18}
          customStyles={{ mb: "16px" }}
        />
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: "16px",
            mt: "16px",
          }}
        >
          <Box
            sx={{
              flex: 1,
              borderRadius: "18px",
              padding: "24px",
              backgroundColor: "grayscale.100",
              minWidth: 0,
            }}
          >
            <CustomSkeleton variant="text" width={48} height={18} customStyles={{ mb: "4px" }} />
            <CustomSkeleton variant="text" width={80} height={24} />
          </Box>
          <Box
            sx={{
              flex: 1,
              borderRadius: "18px",
              padding: "24px",
              backgroundColor: "grayscale.100",
              minWidth: 0,
            }}
          >
            <CustomSkeleton variant="text" width={48} height={18} customStyles={{ mb: "4px" }} />
            <CustomSkeleton variant="text" width={80} height={24} />
          </Box>
        </Box>
      </CommonCard>
    </Box>
  );
};

export default CryptoWalletCardsSkeleton;
