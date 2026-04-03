"use client";

import { Box, Stack, Typography } from "@mui/material";

export interface InvoicesSummaryCardAmounts {
  gbp: number;
  usd: number;
  eur: number;
  aed: number;
}

interface InvoicesSummaryCardProps {
  title: string;
  invoiceCount: number;
  amounts: InvoicesSummaryCardAmounts;
}

function InvoicesSummaryCard({
  title,
  invoiceCount,
  amounts,
}: InvoicesSummaryCardProps) {
  const rows: Array<{ label: string; value: string }> = [
    { label: "No of Invoices", value: String(invoiceCount) },
    { label: "Amount in GBP", value: amounts.gbp.toFixed(2) },
    { label: "Amount in USD", value: amounts.usd.toFixed(2) },
    { label: "Amount in EUR", value: amounts.eur.toFixed(2) },
    { label: "Amount in AED", value: amounts.aed.toFixed(2) },
  ];

  return (
    <Box
      sx={{
        border: "1px solid",
        borderColor: "grayscale.200",
        borderRadius: "12px",
        px: 2,
        py: 1.75,
        bgcolor: "common.white",
      }}
    >
      <Typography variant="textLgMedium" color="grayscale.500">
        {title}
      </Typography>

      <Stack spacing={1.1} sx={{ mt: 1.5 }}>
        {rows.map((row) => (
          <Stack
            key={row.label}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="textSm" color="grayscale.400">
              {row.label}
            </Typography>
            <Typography variant="textSmMedium" color="grayscale.600">
              {row.value}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}

export default InvoicesSummaryCard;

