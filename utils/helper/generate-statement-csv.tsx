import type { StatementData } from "./generate-statement-pdf";

export const generateStatementCSV = (data: StatementData): void => {
  // Prepare CSV rows - match Excel format
  const csvRows: string[] = [];

  // Helper function to escape CSV values (handle commas and quotes)
  const escapeCSV = (value: any): string => {
    if (value === null || value === undefined) return "";
    const stringValue = String(value);
    // If value contains comma, quote, or newline, wrap in quotes and escape quotes
    if (
      stringValue.includes(",") ||
      stringValue.includes('"') ||
      stringValue.includes("\n")
    ) {
      return `"${stringValue.replace(/"/g, '""')}"`;
    }
    return stringValue;
  };

  // Helper function to format CSV row
  const formatRow = (values: any[]): string => {
    return values.map(escapeCSV).join(",");
  };

  // Row 1: Title and Company Name
  csvRows.push(
    formatRow(["", "", "Account Statement", "", "CosmonyxPayments", ""]),
  );

  // Row 2: Account Number and Account Title
  csvRows.push(
    formatRow([
      "Account Number:",
      data.accountNumber,
      "",
      "Account Title:",
      data.companyName || "ABC Corporations Ltd",
      "",
    ]),
  );

  // Row 3: Currency and Address
  csvRows.push(
    formatRow([
      "Currency:",
      data.currency === "GBP" ? "£" : data.currency,
      "",
      "Address:",
      "",
      "",
    ]),
  );

  // Row 4: From Date
  csvRows.push(
    formatRow([
      "From Date:",
      formatDateForCSV(data.period.from),
      "",
      "",
      "",
      "",
    ]),
  );

  // Row 5: To Date
  csvRows.push(
    formatRow(["To Date:", formatDateForCSV(data.period.to), "", "", "", ""]),
  );

  // Row 6: Opening Balance
  csvRows.push(
    formatRow([
      "Opening Balance:",
      formatNumberForCSV(parseBalance(data.openingBalance)),
      "",
      "",
      "",
      "",
    ]),
  );

  // Row 7: Total Credit Amount
  csvRows.push(
    formatRow([
      "Total Credit Amount:",
      formatNumberForCSV(parseBalance(data.totalMoneyIn)),
      "",
      "",
      "",
      "",
    ]),
  );

  // Row 8: Total Debit Amount (sum of all debits from transactions)
  const totalDebits = data.transactions.reduce((sum, t) => {
    const debit = Math.abs(parseBalance(t.moneyOut));
    return sum + debit;
  }, 0);
  csvRows.push(
    formatRow([
      "Total Debit Amount:",
      formatNumberForCSV(totalDebits),
      "",
      "",
      "",
      "",
    ]),
  );

  // Row 9: Closing Balance
  csvRows.push(
    formatRow([
      "Closing Balance:",
      formatNumberForCSV(parseBalance(data.closingBalance)),
      "",
      "",
      "",
      "",
    ]),
  );

  // Row 10-11: Empty rows
  csvRows.push("");
  csvRows.push("");

  // Row 12: Table Headers
  csvRows.push(
    formatRow([
      "Date",
      "Transfer Type",
      "Description",
      "Credit",
      "Debit",
      "Balance",
    ]),
  );

  // Transaction rows
  data.transactions.forEach((transaction) => {
    const date = formatDateForCSV(transaction.created);
    const transferType = formatTransferType(
      transaction.transferType,
      transaction.tranId,
    );
    const description = extractDescription(
      transaction.description,
      transaction.transferType,
    );

    // Credit: empty if 0, otherwise the number
    const creditValue = parseBalance(transaction.moneyIn);
    const credit = creditValue === 0 ? "" : formatNumberForCSV(creditValue);

    // Debit: positive number (remove negative sign)
    const debitValue = Math.abs(parseBalance(transaction.moneyOut));
    const debit = debitValue === 0 ? "" : formatNumberForCSV(debitValue);

    // Balance: number with 2 decimals
    const balance = formatNumberForCSV(parseBalance(transaction.balance), true);

    csvRows.push(
      formatRow([date, transferType, description, credit, debit, balance]),
    );
  });

  // Join all rows with newlines
  const csvContent = csvRows.join("\n");

  // Create blob and download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Account_Statement_${data.period.from.replace(/\s/g, "_")}_to_${data.period.to.replace(/\s/g, "_")}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

// Helper function to format date for CSV
const formatDateForCSV = (dateString: string): string => {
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
// For Transaction Fee: use full description
const extractDescription = (
  description: string,
  transferType: string,
): string => {
  if (transferType === "Faster Payment") {
    // Extract reference from "Sent Money to Arnold UK (44569871) with reference 12345"
    const referenceMatch = description.match(/reference\s+(\S+)/i);
    if (referenceMatch) {
      return referenceMatch[1];
    }
    // If no reference found, try to get last word
    const words = description.split(/\s+/);
    return words[words.length - 1] || description;
  }
  // For Transaction Fee, use full description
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

// Helper function to format number for CSV
const formatNumberForCSV = (
  num: number,
  withDecimals: boolean = false,
): string => {
  if (withDecimals) {
    // Format with commas and 2 decimal places (e.g., 59,422.00)
    return num.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  } else {
    // Format as integer (e.g., 48, 1, 15)
    return Math.round(num).toString();
  }
};
