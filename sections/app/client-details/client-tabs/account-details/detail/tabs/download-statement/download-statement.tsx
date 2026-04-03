"use client";

import React from "react";
import { Box, Typography, Button, Grid2 } from "@mui/material";
import { useForm } from "react-hook-form";
import { FormProvider, RhfDatePicker } from "@root/components";
import { useLazyDownloadStatementQuery } from "@root/services/app/statement/statement-api";
import toast from "react-hot-toast";

interface DownloadStatementFormValues {
  fromDate: Date | null;
  toDate: Date | null;
}
      
interface DownloadStatementTabProps {
  accountId?: string | null;
}

function DownloadStatementTab({ accountId }: DownloadStatementTabProps) {
  const methods = useForm<DownloadStatementFormValues>({
    defaultValues: {
      fromDate: null,
      toDate: null,
    },
  });

  const [downloadStatement, { isLoading }] = useLazyDownloadStatementQuery();

  const fromDate = methods.watch("fromDate");
  const toDate = methods.watch("toDate");

  // Format date to YYYY-MM-DD
  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleDownload = async () => {
    if (!accountId) {
      toast.error("Account ID is missing");
      return;
    }

    const values = methods.getValues();

    if (!values.fromDate || !values.toDate) {
      toast.error("Please select both From and To dates");
      return;
    }

    try {
      const result = await downloadStatement({
        accountId,
        startDate: formatDate(values.fromDate),
        endDate: formatDate(values.toDate),
        format: "pdf",
        filename: `statement_${formatDate(values.fromDate)}_to_${formatDate(values.toDate)}`,
      }).unwrap();

      // Create blob URL and trigger download
      const url = window.URL.createObjectURL(result);
      const link = document.createElement("a");
      link.href = url;
      link.download = `statement_${formatDate(values.fromDate)}_to_${formatDate(values.toDate)}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Statement downloaded successfully");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to download statement");
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "white",
        borderRadius: "16px",
        p: 3,
        pt: 1,
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1,
          flexWrap: { xs: "wrap", md: "nowrap" },
          gap: 2,
        }}
      >
        <Typography variant="textLgMedium" color="grayscale.900">
          Download Statement
        </Typography>
        <Button
          variant="contained"
          onClick={handleDownload}
          disabled={!fromDate || !toDate || isLoading || !accountId}
          sx={{
            minWidth: { xs: "100%", md: "150px" },
            textTransform: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 400,
            backgroundColor: "grayscale.900",
            "&:hover": {
              backgroundColor: "grayscale.800",
            },
            "&:disabled": {
              backgroundColor: "grayscale.300",
              color: "grayscale.500",
            },
            height: "40px",
          }}
        >
          {isLoading ? "Downloading..." : "Download"}
        </Button>
      </Box>

      {/* Date Range Selection */}
      <FormProvider methods={methods}>
        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 12, sm: 6, lg: 3 }}>
            <RhfDatePicker
              name="fromDate"
              label="From"
              fullWidth
              size="small"
            />
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, lg: 3 }}>
            <RhfDatePicker
              name="toDate"
              label="To"
              fullWidth
              size="small"
            />
          </Grid2>
        </Grid2>
      </FormProvider>
    </Box>
  );
}

export default DownloadStatementTab;
