import * as XLSX from "xlsx-js-style";
import type { StatementData } from "./generate-statement-pdf";
import { grayscale } from "../../theme/colors";

// Theme color constants - using colors from theme/colors.ts
const THEME_COLORS = {
  white: "#FFFFFF", // Standard white (also defined in theme as common.white)
  darkGrey: grayscale[800], // #151F29
  lightGrey: grayscale[200], // #E7E9EB
};

export const generateStatementExcel = (data: StatementData): void => {
  // Create a new workbook
  const workbook = XLSX.utils.book_new();

  // Prepare data array for the worksheet - match screenshot exactly
  const worksheetData: any[][] = [];

  // Row 1: Title in column C (centered), Company in column D-E (right-aligned)
  worksheetData.push(["", "", "Account Statement", "", "CosmonyxPayments", ""]);

  // Row 2: Account Number and Account Title
  worksheetData.push([
    "Account Number:",
    data.accountNumber,
    "",
    "Account Title:",
    data.companyName || "ABC Corporations Ltd",
    "",
  ]);

  // Row 3: Currency and Address
  worksheetData.push([
    "Currency:",
    data.currency === "GBP" ? "£" : data.currency,
    "",
    "Address:",
    "",
    "",
  ]);

  // Row 4: From Date
  worksheetData.push([
    "From Date:",
    formatDateForExcel(data.period.from),
    "",
    "",
    "",
    "",
  ]);

  // Row 5: To Date
  worksheetData.push([
    "To Date:",
    formatDateForExcel(data.period.to),
    "",
    "",
    "",
    "",
  ]);

  // Row 6: Opening Balance
  worksheetData.push([
    "Opening Balance:",
    parseBalance(data.openingBalance),
    "",
    "",
    "",
    "",
  ]);

  // Row 7: Total Credit Amount
  worksheetData.push([
    "Total Credit Amount:",
    parseBalance(data.totalMoneyIn),
    "",
    "",
    "",
    "",
  ]);

  // Row 8: Total Debit Amount (sum of all debits from transactions)
  const totalDebits = data.transactions.reduce((sum, t) => {
    const debit = Math.abs(parseBalance(t.moneyOut));
    return sum + debit;
  }, 0);
  worksheetData.push(["Total Debit Amount:", totalDebits, "", "", "", ""]);

  // Row 9: Closing Balance
  worksheetData.push([
    "Closing Balance:",
    parseBalance(data.closingBalance),
    "",
    "",
    "",
    "",
  ]);

  // Row 10-11: Empty rows
  worksheetData.push([]);
  worksheetData.push([]);

  // Row 12: Table Headers
  worksheetData.push([
    "Date",
    "Transfer Type",
    "Description",
    "Credit",
    "Debit",
    "Balance",
  ]);

  // Transaction rows
  data.transactions.forEach((transaction) => {
    const date = formatDateForExcel(transaction.created);
    const transferType = formatTransferType(
      transaction.transferType,
      transaction.tranId,
    );
    // Use original transferType for description extraction, not the formatted one
    const description = extractDescription(
      transaction.description,
      transaction.transferType, // Use original transferType
      transaction.tranId,
      data.accountNumber,
      data.companyName,
      transaction.moneyOut,
    );

    // Credit: empty if 0, otherwise the number (integer, no decimals)
    const creditValue = parseBalance(transaction.moneyIn);
    const credit = creditValue === 0 ? "" : Math.round(creditValue);

    // Debit: positive number (remove negative sign, integer, no decimals)
    const debitValue = Math.abs(parseBalance(transaction.moneyOut));
    const debit = debitValue === 0 ? "" : Math.round(debitValue);

    // Balance: number with 2 decimals
    const balance = parseBalance(transaction.balance);

    worksheetData.push([
      date,
      transferType,
      description,
      credit,
      debit,
      balance,
    ]);
  });

  // Create worksheet from data
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

  // Set column widths to match the image
  worksheet["!cols"] = [
    { wch: 20 }, // Column A - Labels (Account Number, Currency, etc.)
    { wch: 15 }, // Column B - Values
    { wch: 3 }, // Column C - Spacer
    { wch: 15 }, // Column D - Account Title labels
    { wch: 35 }, // Column E - Account Title values / Company name
    { wch: 12 }, // Column F - Empty
  ];

  // Helper to convert hex to RGB for Excel
  const hexToRgb = (hex: string): string => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return "000000";
    return result[1] + result[2] + result[3];
  };

  // Use theme colors from colors.ts
  const darkGrey = hexToRgb(THEME_COLORS.darkGrey);
  const white = hexToRgb(THEME_COLORS.white);
  const lightGrey = hexToRgb(THEME_COLORS.lightGrey);

  // Style Row 1: Title and Company Name
  const titleCell = worksheet["C1"];
  if (titleCell) {
    titleCell.s = {
      font: { bold: true, sz: 16, color: { rgb: darkGrey } },
      alignment: { horizontal: "center", vertical: "center" },
    };
  }

  const companyCell = worksheet["E1"];
  if (companyCell) {
    companyCell.s = {
      font: { bold: true, sz: 16, color: { rgb: darkGrey } },
      alignment: { horizontal: "right", vertical: "center" },
    };
  }

  // Style Rows 2-9: Account Summary (Labels in column A, Values in column B)
  for (let row = 2; row <= 9; row++) {
    // Label cells (column A) - left-aligned, bold
    const labelCell = worksheet[XLSX.utils.encode_cell({ r: row - 1, c: 0 })];
    if (labelCell) {
      labelCell.s = {
        font: { bold: true, sz: 11, color: { rgb: darkGrey } },
        alignment: { horizontal: "left", vertical: "center" },
      };
    }

    // Value cells (column B) - right-aligned
    const valueCell = worksheet[XLSX.utils.encode_cell({ r: row - 1, c: 1 })];
    if (valueCell) {
      valueCell.s = {
        font: { sz: 11, color: { rgb: darkGrey } },
        alignment: { horizontal: "right", vertical: "center" },
        numFmt: row >= 6 && row <= 9 ? "#,##0.00" : "@", // Number format for balance rows
      };
    }

    // Account Title label (column D)
    if (row === 2 || row === 3) {
      const accountLabelCell =
        worksheet[XLSX.utils.encode_cell({ r: row - 1, c: 3 })];
      if (accountLabelCell) {
        accountLabelCell.s = {
          font: { bold: true, sz: 11, color: { rgb: darkGrey } },
          alignment: { horizontal: "left", vertical: "center" },
        };
      }
    }

    // Account Title value (column E)
    if (row === 2 || row === 3) {
      const accountValueCell =
        worksheet[XLSX.utils.encode_cell({ r: row - 1, c: 4 })];
      if (accountValueCell) {
        accountValueCell.s = {
          font: { sz: 11, color: { rgb: darkGrey } },
          alignment: { horizontal: "left", vertical: "center" },
        };
      }
    }
  }

  // Style Row 12: Table Header (light grey background, dark text, bold) - matching Figma design
  const headerRow = 12;
  const headerColumns = ["A", "B", "C", "D", "E", "F"];
  headerColumns.forEach((col, index) => {
    const cellRef = col + headerRow;
    const cell = worksheet[cellRef];
    if (cell) {
      cell.s = {
        fill: { fgColor: { rgb: lightGrey } },
        font: { bold: true, sz: 11, color: { rgb: darkGrey } },
        alignment: {
          horizontal: index >= 3 ? "right" : "left", // Right align Credit, Debit, Balance
          vertical: "center",
        },
        border: {
          top: { style: "thin", color: { rgb: lightGrey } },
          bottom: { style: "thin", color: { rgb: lightGrey } },
          left: { style: "thin", color: { rgb: lightGrey } },
          right: { style: "thin", color: { rgb: lightGrey } },
        },
      };
    }
  });

  // Style Transaction Rows (13+): White background, black text
  const dataStartRow = 13;
  data.transactions.forEach((_, index) => {
    const row = dataStartRow + index;
    const dataColumns = ["A", "B", "C", "D", "E", "F"];
    dataColumns.forEach((col, colIndex) => {
      const cellRef = col + row;
      const cell = worksheet[cellRef];
      if (cell) {
        cell.s = {
          fill: { fgColor: { rgb: white } },
          font: { sz: 11, color: { rgb: darkGrey } },
          alignment: {
            horizontal: colIndex >= 3 ? "right" : "left", // Right align Credit, Debit, Balance
            vertical: "center",
          },
          numFmt:
            colIndex === 3 || colIndex === 4
              ? "0"
              : colIndex === 5
                ? "#,##0.00"
                : "@", // Credit and Debit: integers, Balance: 2 decimals
          border: {
            top: { style: "thin", color: { rgb: lightGrey } },
            bottom: { style: "thin", color: { rgb: lightGrey } },
            left: { style: "thin", color: { rgb: lightGrey } },
            right: { style: "thin", color: { rgb: lightGrey } },
          },
        };
      }
    });
  });

  // Add worksheet to workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Statement");

  // Generate filename
  const fileName = `Account_Statement_${data.period.from.replace(/\s/g, "_")}_to_${data.period.to.replace(/\s/g, "_")}.xlsx`;

  // Write and download
  XLSX.writeFile(workbook, fileName);
};

// Helper function to format date for Excel
const formatDateForExcel = (dateString: string): string => {
  // Convert "01 Dec 2025" or "01 Dec 25 10:20:03" to "01/Dec/2025"
  const dateMatch = dateString.match(/(\d{1,2})\s+(\w{3})\s+(\d{2,4})/);
  if (dateMatch) {
    const day = dateMatch[1].padStart(2, "0");
    const month = dateMatch[2];
    const year = dateMatch[3].length === 2 ? `20${dateMatch[3]}` : dateMatch[3];
    return `${day}/${month}/${year}`;
  }
  return dateString;
};

// Helper function to format transfer type
const formatTransferType = (transferType: string, tranId: string): string => {
  if (transferType === "Faster Payment") {
    return "UK FASTER";
  } else if (transferType === "Transaction Fee") {
    return `UK FASTER Fee ${tranId}`;
  }
  return transferType;
};

// Helper function to extract description
// For Faster Payment: extract reference number (e.g., "12345", "dsdsdada")
// For Transaction Fee: format as "TF £ 15.00 - FP205496 - 88997745 - ABC Corporations Ltd"
const extractDescription = (
  description: string,
  transferType: string,
  tranId?: string,
  accountNumber?: string,
  companyName?: string,
  moneyOut?: string,
): string => {
  if (transferType === "Faster Payment") {
    // Extract reference from description
    // Try to match patterns like "12345", "123456", "dsdsdada" at the end
    const referenceMatch = description.match(/reference\s+(\S+)/i);
    if (referenceMatch) {
      return referenceMatch[1];
    }
    // If description is just a number or simple text, return it as is
    if (/^\d+$/.test(description.trim()) || description.trim().length < 20) {
      return description.trim();
    }
    // Try to get last word/number
    const words = description.split(/\s+/);
    const lastWord = words[words.length - 1];
    if (lastWord) {
      return lastWord;
    }
    return description;
  }
  // For Transaction Fee, format as "TF £ 15.00 - FP205496 - 88997745 - ABC Corporations Ltd"
  if (transferType === "Transaction Fee") {
    // Extract amount from moneyOut (remove £ and get the number)
    let amount = "";
    if (moneyOut) {
      const cleaned = moneyOut.replace(/£\s*/g, "").replace(/,/g, "").trim();
      const numValue = Math.abs(parseFloat(cleaned));
      if (!isNaN(numValue)) {
        amount = numValue.toFixed(2);
      }
    }
    // Fallback to extracting from description
    if (!amount) {
      const amountMatch = description.match(/£\s*([\d,]+\.?\d*)/);
      amount = amountMatch ? amountMatch[1] : "";
    }
    if (tranId && accountNumber && companyName && amount) {
      return `TF £ ${amount} - ${tranId} - ${accountNumber} - ${companyName}`;
    }
    return description;
  }
  return description;
};

// Helper function to parse balance (remove £ and commas, return number)
const parseBalance = (balanceString: string): number => {
  // Remove £, spaces, and commas, handle negative
  const cleaned = balanceString.replace(/£\s*/g, "").replace(/,/g, "").trim();
  const numValue = parseFloat(cleaned);
  if (isNaN(numValue)) return 0;
  // Return with 2 decimal places
  return Math.round(numValue * 100) / 100;
};
