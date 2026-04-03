"use client";

import React from "react";
import { Box, Stack, Grid2 } from "@mui/material";
import {
  BoxLayout,
  ChipStatus,
  Button,
  CustomTypography,
  CustomSkeleton,
} from "@root/components";
import { TransactionDetailsLeftColumn } from "./transaction-details-left-column";
import { TransactionDetailsRightColumn } from "./transaction-details-right-column";
import TransactionDetailsModals from "./transaction-details-modals";
import { useTransactionsDetails } from "./use-transactions-details";
import { getTransactionStatusChipConfig } from "../Tabs/all-table/all-table.data";

const TransactionDetail = () => {
  const {
    transactionId,
    transactionData,
    isTransactionLoading,
    isAttachTagsOpen,
    setIsAttachTagsOpen,
    category,
    setCategory,
    tagName,
    setTagName,
    handleDownloadPDF,
    handleAttachTags,
    isAttachingTags,
  } = useTransactionsDetails();

  const statusChipConfig = getTransactionStatusChipConfig(
    transactionData?.data?.transaction?.status,
  );

  const showHeaderLoading = isTransactionLoading;

  return (
    <BoxLayout
      customStyles={{
        width: "100%",
        mt: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xxs: "column", xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xxs: "stretch", xs: "flex-start", sm: "center" },
          gap: { xxs: 1.5, xs: 2, sm: 2 },
          minWidth: 0,
        }}
      >
        <Box sx={{ minWidth: 0, maxWidth: "100%" }}>
          {showHeaderLoading ? (
            <CustomSkeleton
              width="100%"
              height={24}
              customStyles={{ mb: 1, maxWidth: { xxs: 120, xs: 160, sm: 180 } }}
            />
          ) : (
            <CustomTypography
              variant="xsBold"
          
            >
              {transactionData?.data?.transaction?.reference}
            </CustomTypography>
          )}
          <Box>
            {showHeaderLoading ? (
              <CustomSkeleton
                width="100%"
                height={24}
                customStyles={{ maxWidth: { xxs: 100, xs: 120, sm: 140 } }}
                sx={{ display: "block" }}
              />
            ) : (
              <ChipStatus
                label={statusChipConfig.label}
                type={statusChipConfig.type}
                size="small"
              />
            )}
          </Box>
        </Box>

        <Stack
          direction="row"
          spacing={{ xxs: 1, xs: 1.5, sm: 1.5 }}
          alignItems="stretch"
          sx={{
            width: { xxs: "100%", xs: "100%", sm: "auto" },
            flexWrap: { xxs: "wrap", xs: "wrap", sm: "nowrap" },
            gap: { xxs: 1, xs: 0, sm: 0 },
          }}
        >
          <Button
            variant="outlined"
            onClick={handleDownloadPDF}
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              borderColor: "grayscale.300",
              color: "grayscale.800",
              flex: { xxs: "1 1 100%", xs: "1 1 auto", sm: "none" },
              minWidth: { xxs: 0, xs: "auto", sm: "100px" },
              px: { xxs: 1.5, sm: 2 },
              "&:hover": {
                borderColor: "grayscale.400",
                backgroundColor: "grayscale.50",
              },
            }}
            size="small"
          >
            Download
          </Button>
          <Button
            variant="contained"
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              backgroundColor: "grayscale.900",
              color: "common.white",
              flex: { xxs: "1 1 100%", xs: "1 1 auto", sm: "none" },
              minWidth: { xxs: 0, xs: "auto", sm: "100px" },
              px: { xxs: 1.5, sm: 2 },
              "&:hover": {
                backgroundColor: "grayscale.800",
              },
            }}
            size="small"
            onClick={() => setIsAttachTagsOpen(true)}
          >
            Attach Tags
          </Button>
        </Stack>
      </Box>

      <Grid2 container spacing={{ xs: 2, sm: 3 }} sx={{ mt: { xs: 2, sm: 3 } }}>
        <TransactionDetailsLeftColumn
          transactionData={transactionData}
          transactionId={transactionId}
          isTransactionLoading={isTransactionLoading}
        />

        <TransactionDetailsRightColumn transactionId={transactionId} />
      </Grid2>

      <TransactionDetailsModals
        transactionData={transactionData}
        isAttachTagsOpen={isAttachTagsOpen}
        setIsAttachTagsOpen={setIsAttachTagsOpen}
        category={category}
        setCategory={setCategory}
        tagName={tagName}
        setTagName={setTagName}
        onAttachTags={handleAttachTags}
        isAttachingTags={isAttachingTags}
      />
    </BoxLayout>
  );
};

export default TransactionDetail;
