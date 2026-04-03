"use client";

import React from "react";
import { Box, Stack, Grid2 } from "@mui/material";
import { BoxLayout, ChipStatus, Button, CustomTypography, CustomSkeleton } from "@root/components";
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

  const statusChipConfig = getTransactionStatusChipConfig(transactionData?.data?.transaction?.status);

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
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
        }}
      >
        <Box>
          {showHeaderLoading ? (
            <CustomSkeleton width={180} height={24} customStyles={{ mb: 1 }} />
          ) : (
            <CustomTypography
              variant="xsBold"
              customStyles={{
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "grayscale.800",
                mb: 1,
              }}
            >
              {transactionData?.data?.transaction?.reference}
            </CustomTypography>
          )}
          {showHeaderLoading ? (
            <CustomSkeleton width={140} height={24} sx={{ display: "block" }} />
          ) : (
            <ChipStatus
              sx={{ width: "fit-content", p: 0.2 }}
              label={statusChipConfig.label}
              type={statusChipConfig.type}
              size="small"
            />
          )}
        </Box>

        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
          sx={{
            width: { xs: "100%", sm: "auto" },
            flexWrap: { xs: "wrap", sm: "nowrap" },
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
              flex: { xs: "1 1 auto", sm: "none" },
              minWidth: { xs: "auto", sm: "100px" },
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
              flex: { xs: "1 1 auto", sm: "none" },
              minWidth: { xs: "auto", sm: "100px" },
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
