"use client";

import React from "react";
import { Box, Typography, Stack, Divider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Grid2 as Grid } from "@mui/material";
import Image from "next/image";
import { ClientDetailsViewLogo } from "@root/images";
import { INVOICES_TABLE_DATA } from "../data/invoices-table.data";

interface ViewInvoiceProps {
  id: string | null;
}

const ViewInvoice: React.FC<ViewInvoiceProps> = ({ id }) => {
  const invoiceData = INVOICES_TABLE_DATA.find((item) => item.id === Number(id)) || INVOICES_TABLE_DATA[0];

  return (
    <Box sx={{ width: "100%", maxWidth: "1600px", margin: "0 auto", p: { xs: 1, sm: 2, md: 4 } }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 4, md: 6, lg: 8 },
          borderRadius: "24px",
          border: "1px solid",
          borderColor: "grayscale.200",
          bgcolor: "common.white",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* Header Section */}
        <Box
          sx={{
            bgcolor: "#F2F5F9",
            borderRadius: "12px",
            p: { xs: 2, sm: "20px 42px" },
            mb: { xs: 4, md: 8 },
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          {/* Left Side: Title and Billed To */}
          <Box>
            <Typography variant="XLBold" color="grayscale.900" sx={{ fontSize: { xs: "24px", md: "32px" }, mb: 4, display: "block" }}>
              Invoice
            </Typography>
            
            <Box>
              <Typography variant="textXs" color="grayscale.500" sx={{ mb: 0.5, display: "block" }}>
                Billed To:
              </Typography>
              <Typography variant="textMdBold" color="grayscale.900">
                {invoiceData.accountTitle}
              </Typography>
              <Typography variant="textSm" color="grayscale.600" sx={{ maxWidth: "300px", display: "block", mt: 0.5 }}>
                Unit 27 Apartment 3A Maple Ridge Street Toronto ON M4B 1G7 Canada
              </Typography>
            </Box>
          </Box>

          {/* Right Side: Metadata */}
          <Box sx={{ textAlign: { xs: "left", sm: "right" }, alignSelf: "flex-start" }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="textXs" color="grayscale.500" sx={{ display: "block" }}>
                Invoice No.
              </Typography>
              <Typography variant="textMdBold" color="grayscale.900">
                {invoiceData.invoice}
              </Typography>
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="textXs" color="grayscale.500" sx={{ display: "block" }}>
                Issued on
              </Typography>
              <Typography variant="textMdBold" color="grayscale.900">
                December 3, 2025.
              </Typography>
            </Box>
            
            <Box>
              <Typography variant="textXs" color="grayscale.500" sx={{ display: "block" }}>
                Reference
              </Typography>
              <Typography variant="textMdBold" color="grayscale.900">
                -
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Description Table */}
        <Box sx={{ mb: 4, overflowX: "auto" }}>
          <TableContainer component={Box}>
            <Table sx={{ minWidth: 600 }}>
              <TableHead>
                <TableRow sx={{ borderBottom: "1px solid", borderColor: "grayscale.200" }}>
                  <TableCell sx={{ pt: "20px", pb: "8px", pl: { xs: 2, sm: "42px" }, pr: 0, border: "none" }}>
                    <Typography variant="textSmBold" color="grayscale.900">
                      DESCRIPTION
                    </Typography>
                  </TableCell>
                  <TableCell align="right" sx={{ pt: "20px", pb: "8px", pr: { xs: 2, sm: "42px" }, pl: 0, border: "none" }}>
                    <Typography variant="textXsMedium" color="grayscale.400">
                      TOTAL
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow sx={{ "& td": { border: "none", py: 3, px: { xs: 2, sm: "42px" } } }}>
                  <TableCell sx={{ pl: { xs: 2, sm: "42px" }, pr: 0 }}>
                    <Typography variant="textSm" color="grayscale.800">
                      Item1
                    </Typography>
                  </TableCell>
                  <TableCell align="right" sx={{ pr: { xs: 2, sm: "42px" }, pl: 0 }}>
                    <Typography variant="textSm" color="grayscale.800">
                      4,000.00
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        {/* Totals and Due Date */}
        <Box sx={{ mt: 4, mb: { xs: 4, md: 8 } }}>
          <Divider sx={{  borderBottomWidth: "1px", borderRadius: "2px", borderColor: "grayscale.200" }} />
          
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems="flex-start"
            spacing={4}
          >
            <Typography 
              variant="textXs" 
              color="grayscale.800" 
              sx={{ pt:"10px"}}
            >
              Due Date: 20-Dec-2025
            </Typography>
            
            <Box
              sx={{
                width: "210px",
                height: "90px",
                p: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "10px",
                bgcolor: "#F9F9F9",
                border: "1px solid",
                borderColor: "grayscale.200",
                borderRadius: "0px 4px 12px 12px",
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="textXsMedium" color="grayscale.400" sx={{ fontSize: "12px" }}>
                  Subtotal
                </Typography>
                <Typography variant="textXs" color="grayscale.900" sx={{ fontSize: "12px" }}>
                  4,000.00
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Typography variant="textXsMedium" color="grayscale.400" sx={{ fontSize: "12px" }}>
                    Total
                  </Typography>
                  <Typography variant="textXsMedium" color="grayscale.900" sx={{ fontSize: "12px" }}>
                    (GBP)
                  </Typography>
                </Box>
                <Typography variant="textMdBold"color="grayscale.900" sx={{ fontSize: "16px" }}>
                  4,000.00
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Box>

        <Divider sx={{ mb: 6, borderColor: "transparent" }} />

        {/* Footer Section - Company Info and Payment Instructions */}
        <Grid container spacing={{ xs: 4, md: 0 }}>
          {/* Company Info */}
          <Grid size={{ xs: 12, md: 3, lg: 2.3 }} sx={{ display: "flex", gap: 2, pr: { md: 3 }, borderRight: { md: "1px solid" }, borderColor: { md: "grayscale.200" } }}>
            <Box sx={{ width: 56, height: 56, bgcolor: "common.black", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Image src={ClientDetailsViewLogo} alt="Logo" width={32} height={32} />
            </Box>
            <Box>
              <Typography variant="textSmBold" color="grayscale.900" sx={{ mb: 0.5, display: "block" }}>
                Cosmonyx
              </Typography>
              <Typography variant="textXs" color="grayscale.600" sx={{ display: "block", fontSize: "10px", lineHeight: "140%" }}>
                2B, 19628, 55A Avenue,
              </Typography>
              <Typography variant="textXs" color="grayscale.600" sx={{ display: "block", fontSize: "10px", lineHeight: "140%" }}>
                Langley, British Columbia,
              </Typography>
              <Typography variant="textXs" color="grayscale.600" sx={{ display: "block", fontSize: "10px", lineHeight: "140%" }}>
                V3A 3X2, Canada.
              </Typography>
              <Typography variant="textXs" color="primary.main" sx={{ mt: 1, cursor: "pointer", fontWeight: 600, fontSize: "11px" }}>
                help@cosmonyx.co.uk
              </Typography>
            </Box>
          </Grid>

          {/* Payment Instructions */}
          <Grid size={{ xs: 12, md: 6, lg: 7.2 }} sx={{ px: { md: 4 }, borderRight: { md: "1px solid" }, borderColor: { md: "grayscale.200" } }}>
            <Typography variant="textSmBold" color="grayscale.900" sx={{ mb: 1, display: "block", fontSize: "12px" }}>
              Payment Instructions
            </Typography>
            <Typography variant="textXs" color="grayscale.600" sx={{ mb: 1.5, display: "block", fontSize: "11px" }}>
              Kindly make the payment to the following bank account details:
            </Typography>
            
            <Typography variant="textXsBold" color="grayscale.900" sx={{ mb: 1.5, display: "block", fontSize: "11px" }}>
              UK FASTER Payment Account:
            </Typography>
            
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, 1fr)", lg: "repeat(8, 1fr)" }, gap: 2 }}>
              {[
                { label: "Account Name", v: "Syncom LTD" },
                { label: "Account Number", v: "2990 8836" },
                { label: "Currency", v: "GBP, EUR, USD" },
                { label: "Sort Code", v: "04-06-53" },
                { label: "Bank Name", v: "Clear Junction Limited" },
                { label: "Addressable in", v: "SEPA, FPS, CHAPS, BACS" },
                { label: "SWIFT/BIC", v: "CLJUGB21" },
                { label: "IBAN", v: "GB89 CLJU 0413 0729 9088 36" },
              ].map((item) => (
                <Box key={item.label}>
                  <Typography variant="textXsMedium" color="grayscale.400" sx={{ display: "block", mb: 0.5, fontSize: "9px" }}>
                    {item.label}
                  </Typography>
                  <Typography variant="textXsMedium" color="grayscale.900" sx={{ wordBreak: "break-all", fontSize: "10px", lineHeight: "120%" }}>
                    {item.v}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Registered Office */}
          <Grid size={{ xs: 12, md: 3, lg: 2.5 }} sx={{ pl: { md: 4 } }}>
            <Typography variant="textSmBold" color="grayscale.900" sx={{ mb: 1, display: "block", fontSize: "12px" }}>
              Registered Office:
            </Typography>
            <Typography variant="textXs" color="grayscale.600" sx={{ display: "block", fontSize: "10px" }}>
              54 8985, 25 Street,
            </Typography>
            <Typography variant="textXs" color="grayscale.600" sx={{ display: "block", fontSize: "10px" }}>
              Dubai UAE.
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      {/* Download Button */}
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6, mb: 4 }}>
        <Button
          variant="contained"
          sx={{
            bgcolor: "grayscale.900",
            color: "common.white",
            textTransform: "none",
            borderRadius: "12px",
            px: 3,
            py: 1,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 1,
            "&:hover": { bgcolor: "grayscale.800" },
          }}
        >
          <Typography variant="textSmBold">Download</Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 15L12 3M12 15L8 11M12 15L16 11M4 17V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Box>
        </Button>
      </Box>
    </Box>
  );
};

export default ViewInvoice;
