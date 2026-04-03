"use client";

import * as XLSX from "xlsx";
import jsPDF from "jspdf";

import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import toast from "react-hot-toast";

import { DropdownButton } from "@root/components";
import type { DropdownOptionI } from "@root/components/dropdown-button/dropdown-button.interface";
import { EXPORT_FILE_TYPE, EXPORT_TYPE } from "@root/utils/constants";
import { downloadFile } from "@root/utils/helper/download-file";

import type { InvoiceDataItem } from "../data/invoices-table.data";

interface InvoicesDownloadDropdownProps {
  rows: InvoiceDataItem[];
  filenamePrefix?: string;
  disabled?: boolean;
}

const menuSxProps: SxProps<Theme> = {
  "& .MuiPaper-root": {
    borderRadius: 2,
    boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
    mt: 1,
    minWidth: 160,
    py: 0.5,
  },
  "& .MuiMenuItem-root": {
    px: 2,
    py: 1.25,
    fontSize: "16px",
    "&:hover": {
      backgroundColor: "action.hover",
    },
    "& .MuiTypography-root": {
      color: "#000000 !important",
      fontSize: "16px",
    },
  },
};

const buildExcelBlob = (rows: InvoiceDataItem[]): Blob => {
  const sheetRows = rows.map((row) => ({
    Month: row.month,
    Invoice: row.invoice,
    "Account Title": row.accountTitle,
    "Partner Bank": row.partnerBank,
    Type: row.type,
    Amount: row.amount,
    Status: row.status,
  }));

  const worksheet = XLSX.utils.json_to_sheet(sheetRows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Invoices");

  const arrayBuffer = XLSX.write(workbook, { type: "array", bookType: "xlsx" });
  return new Blob([arrayBuffer], { type: EXPORT_FILE_TYPE[EXPORT_TYPE.XLS] });
};

const buildPdfBlob = (rows: InvoiceDataItem[]): Blob => {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Invoices", 10, 12);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  let y = 20;
  const pageHeight = doc.internal.pageSize.getHeight();
  const lineHeight = 6;

  const safeText = (value: unknown) => String(value ?? "").replace(/\s+/g, " ").trim();

  rows.forEach((row, index) => {
    const line = `${index + 1}. ${safeText(row.invoice)} • ${safeText(
      row.accountTitle,
    )} • ${safeText(row.partnerBank)} • ${safeText(row.status)}`;

    if (y > pageHeight - 12) {
      doc.addPage();
      y = 12;
    }

    doc.text(line, 10, y, { maxWidth: 190 });
    y += lineHeight;
  });

  return doc.output("blob");
};

function InvoicesDownloadDropdown({
  rows,
  filenamePrefix = "invoices",
  disabled,
}: InvoicesDownloadDropdownProps) {
  const handleDownloadExcel = (closeMenu: () => void) => {
    try {
      const blob = buildExcelBlob(rows);
      downloadFile(
        blob,
        `${filenamePrefix}-${Date.now()}.xlsx`,
        EXPORT_FILE_TYPE[EXPORT_TYPE.XLS],
      );
      toast.success("Excel file downloaded successfully!");
    } catch {
      toast.error("Failed to download Excel file. Please try again.");
    } finally {
      closeMenu();
    }
  };

  const handleDownloadPDF = (closeMenu: () => void) => {
    try {
      const blob = buildPdfBlob(rows);
      downloadFile(
        blob,
        `${filenamePrefix}-${Date.now()}.pdf`,
        EXPORT_FILE_TYPE[EXPORT_TYPE.PDF],
      );
      toast.success("PDF file downloaded successfully!");
    } catch {
      toast.error("Failed to download PDF file. Please try again.");
    } finally {
      closeMenu();
    }
  };

  const dropdownOptions: DropdownOptionI[] = [
    {
      id: 1,
      title: "Download Excel",
      handleClick: handleDownloadExcel,
      titleSx: { color: "#000000" } as SxProps<Theme>,
    },
    {
      id: 2,
      title: "Download PDF",
      handleClick: handleDownloadPDF,
      titleSx: { color: "#000000" } as SxProps<Theme>,
    },
  ];

  return (
    <Box
      sx={{
        display: "inline-block",
        "& button.MuiButton-root": {
          height: "38px !important",
          padding: "6px 10px !important",
          minHeight: "38px !important",
          color: "inherit",
        },
      }}
    >
      <DropdownButton
        dropdownName="Download"
        dropdownOptions={dropdownOptions}
        btnVariant="outlined"
        hasEndIcon={true}
        menuSxProps={menuSxProps}
        color="inherit"
        size="small"
        disabled={disabled ?? rows.length === 0}
      />
    </Box>
  );
}

export default InvoicesDownloadDropdown;
