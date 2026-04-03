import jsPDF from "jspdf";
import { grayscale, error } from "../../theme/colors";

export interface Transaction {
  created: string;
  tranId: string;
  transferType: string;
  description: string;
  moneyIn: string;
  moneyOut: string;
  balance: string;
}

export interface StatementData {
  period: {
    from: string;
    to: string;
  };
  openingBalance: string;
  totalMoneyIn: string;
  totalMoneyOut: string;
  closingBalance: string;
  accountNumber: string;
  swiftBic: string;
  currency: string;
  companyName: string;
  transactions: Transaction[];
}

export const generateStatementPDF = async (
  data: StatementData,
): Promise<void> => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 10;
  const contentWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  // Helper function to convert hex to RGB
  const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) {
      throw new Error(`Invalid hex color: ${hex}`);
    }
    return [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16),
    ];
  };

  // Colors from theme
  const darkGrey = hexToRgb(grayscale[800]); // Text
  const borderGrey = hexToRgb(grayscale[200]); // Borders
  const white: [number, number, number] = [255, 255, 255];

  // Background - white for simplicity
  doc.setFillColor(...white);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // Header - Logo and Company Name
  // Draw logo icon (two interlocking circles) and text
  const logoX = margin;
  const logoY = yPosition + 3;
  const circleRadius = 2.5;
  const circleSpacing = 4;

  // Draw interlocking circles
  doc.setDrawColor(...darkGrey);
  doc.setLineWidth(0.5);
  doc.circle(logoX + circleRadius, logoY, circleRadius, "S");
  doc.circle(
    logoX + circleRadius + circleSpacing,
    logoY + 1,
    circleRadius,
    "S",
  );

  // cosmonyx text
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("cosmonyx", logoX + circleRadius * 2 + circleSpacing + 3, logoY + 2);

  // Company Name
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...darkGrey);
  doc.text(
    data.companyName || "ABC Corporations Ltd",
    pageWidth - margin,
    yPosition + 8,
    {
      align: "right",
    },
  );

  yPosition += 20;

  // Title - Extract month and year from period
  const getStatementTitle = (period: { from: string; to: string }) => {
    const dateParts = period.to.split(" ");
    if (dateParts.length >= 3) {
      const month = dateParts[1];
      const year = dateParts[2];
      const monthNames: { [key: string]: string } = {
        Jan: "January",
        Feb: "February",
        Mar: "March",
        Apr: "April",
        May: "May",
        Jun: "June",
        Jul: "July",
        Aug: "August",
        Sep: "September",
        Oct: "October",
        Nov: "November",
        Dec: "December",
      };
      return `Account Statement - ${monthNames[month] || month} ${year}`;
    }
    return `Account Statement - ${period.from} to ${period.to}`;
  };

  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text(getStatementTitle(data.period), margin, yPosition);
  yPosition += 10;

  // Statement Summary Card (Left) - Table format
  const cardWidth = (contentWidth - 8) / 2;
  const summaryRowHeight = 7;
  const summaryPadding = 8;
  const summaryRows = [
    { label: "Period", value: `${data.period.from} to ${data.period.to}` },
    { label: "Opening Balance", value: data.openingBalance },
    { label: "Total Money In", value: data.totalMoneyIn },
    { label: "Total Money Out", value: data.totalMoneyOut },
    { label: "Closing Balance", value: data.closingBalance, bold: true },
  ];
  const titleHeight = 10;
  const cardHeight = titleHeight + summaryRows.length * summaryRowHeight + 4;

  // Simple border - just outline (no fill)
  doc.setDrawColor(...borderGrey);
  doc.setLineWidth(0.2);
  doc.rect(margin, yPosition, cardWidth, cardHeight, "S");

  // Title
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Statement Summary", margin + summaryPadding, yPosition + 7);

  // Table rows
  let summaryY = yPosition + titleHeight + 4;
  summaryRows.forEach((row, index) => {
    if (index > 0) {
      doc.setDrawColor(...borderGrey);
      doc.setLineWidth(0.2);
      doc.line(
        margin + summaryPadding,
        summaryY - summaryRowHeight / 2,
        margin + cardWidth - summaryPadding,
        summaryY - summaryRowHeight / 2,
      );
    }

    // Label - left aligned
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...darkGrey);
    doc.text(`${row.label}:`, margin + summaryPadding, summaryY);

    // Value - right aligned
    doc.setFontSize(11);
    if (row.bold) {
      doc.setFont("helvetica", "bold");
    } else {
      doc.setFont("helvetica", "normal");
    }
    doc.setTextColor(...darkGrey);
    doc.text(row.value, margin + cardWidth - summaryPadding, summaryY, {
      align: "right",
    });

    summaryY += summaryRowHeight;
  });

  // Account Details Card (Right) - Table format
  const rightCardX = margin + cardWidth + 8;
  const accountRows = [
    { label: "Account Number", value: data.accountNumber },
    { label: "SWIFT/BIC", value: data.swiftBic },
    { label: "Currency", value: data.currency },
  ];
  const accountCardHeight =
    titleHeight + accountRows.length * summaryRowHeight + 4;

  // Simple border - just outline (no fill)
  doc.setDrawColor(...borderGrey);
  doc.setLineWidth(0.2);
  doc.rect(rightCardX, yPosition, cardWidth, accountCardHeight, "S");

  // Title
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Account Details", rightCardX + summaryPadding, yPosition + 7);

  // Table rows
  let accountY = yPosition + titleHeight + 4;
  accountRows.forEach((row, index) => {
    if (index > 0) {
      doc.setDrawColor(...borderGrey);
      doc.setLineWidth(0.2);
      doc.line(
        rightCardX + summaryPadding,
        accountY - summaryRowHeight / 2,
        rightCardX + cardWidth - summaryPadding,
        accountY - summaryRowHeight / 2,
      );
    }

    // Label - left aligned
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...darkGrey);
    doc.text(`${row.label}:`, rightCardX + summaryPadding, accountY);

    // Value - right aligned
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...darkGrey);
    doc.text(row.value, rightCardX + cardWidth - summaryPadding, accountY, {
      align: "right",
    });

    accountY += summaryRowHeight;
  });

  yPosition += Math.max(cardHeight, accountCardHeight) + 12;

  // Transactions Section
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Transactions", margin, yPosition);
  yPosition += 8;

  // Transactions Table
  const tableStartY = yPosition;
  const rowHeight = 9;
  const headerHeight = 9;
  const cellPadding = 2.5;
  // Optimized column widths - must sum to 1.0
  // Based on actual data requirements from screenshot
  const colWidths = [
    contentWidth * 0.15, // Created: "01 Dec 25 10:20:03" (19 chars)
    contentWidth * 0.08, // Tran. ID: "FP205496" (8 chars)
    contentWidth * 0.12, // Transfer Type: "Faster Payment" (15 chars), "Transaction Fee" (15 chars)
    contentWidth * 0.33, // Description: Maximum space for long text
    contentWidth * 0.1, // Money In: "£ 0.00" (7 chars)
    contentWidth * 0.11, // Money Out: "-£ 1.00" (8 chars), "-£ 500.00" (10 chars)
    contentWidth * 0.11, // Balance: "£ 59,469.00" (12 chars)
  ];

  // Calculate column start positions
  const colPositions: number[] = [margin];
  let currentPos = margin;
  for (let i = 0; i < colWidths.length; i++) {
    currentPos += colWidths[i];
    colPositions.push(currentPos);
  }

  // Header - Use darkGrey instead of black to match Figma
  doc.setFillColor(...darkGrey);
  doc.rect(margin, yPosition, contentWidth, headerHeight, "F");

  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...white);
  const headers = [
    "Created",
    "Tran. ID",
    "Transfer Type",
    "Description",
    "Money In",
    "Money Out",
    "Balance",
  ];
  headers.forEach((header, index) => {
    const align = index >= 4 ? "right" : "left"; // Right align money columns
    const xPos =
      colPositions[index] +
      (align === "right" ? colWidths[index] - cellPadding : cellPadding);
    const yPos = yPosition + headerHeight / 2 + 2.5; // Center vertically
    doc.text(header, xPos, yPos, {
      align: align as "left" | "right" | "center",
    });
  });

  // Draw vertical lines in header (white lines on black background)
  doc.setDrawColor(...white);
  doc.setLineWidth(0.1);
  for (let i = 1; i < colPositions.length - 1; i++) {
    doc.line(
      colPositions[i],
      yPosition,
      colPositions[i],
      yPosition + headerHeight,
    );
  }

  yPosition += headerHeight;

  // Table Rows - limit to fit on one page
  doc.setFontSize(7);
  doc.setFont("helvetica", "normal");
  const maxRows = Math.floor((pageHeight - yPosition - 50) / rowHeight);
  const transactionsToShow = data.transactions.slice(0, maxRows);

  transactionsToShow.forEach((transaction, rowIndex) => {
    // Row background
    doc.setFillColor(...white);
    doc.rect(margin, yPosition, contentWidth, rowHeight, "F");

    const rowData = [
      transaction.created,
      transaction.tranId,
      transaction.transferType,
      transaction.description,
      transaction.moneyIn,
      transaction.moneyOut,
      transaction.balance,
    ];

    rowData.forEach((cell, cellIndex) => {
      // Use dark grey for all text, including Money Out
      doc.setTextColor(...darkGrey);

      const availableWidth = colWidths[cellIndex] - cellPadding * 2;
      const align = cellIndex >= 4 ? "right" : "left";
      const xPos =
        colPositions[cellIndex] +
        (align === "right" ? colWidths[cellIndex] - cellPadding : cellPadding);
      const yPos = yPosition + rowHeight / 2 + 3;

      // Use jsPDF's splitTextToSize to accurately measure what fits
      // This is the most accurate way to handle text truncation
      const lines = doc.splitTextToSize(cell, availableWidth);

      let displayText = cell;

      // If text is split into multiple lines, truncate and add ellipsis
      if (lines.length > 1) {
        // Get the first line and check if we need to add ellipsis
        const firstLine = lines[0];
        // Measure the width of first line + "..."
        const ellipsisWidth = doc.getTextWidth("...");
        const firstLineWidth = doc.getTextWidth(firstLine);

        // If first line + ellipsis fits, use it
        if (firstLineWidth + ellipsisWidth <= availableWidth) {
          // Try to add a few more characters before ellipsis
          let truncated = cell;
          for (let i = cell.length; i > 0; i--) {
            const testText = cell.substring(0, i) + "...";
            if (doc.getTextWidth(testText) <= availableWidth) {
              truncated = testText;
              break;
            }
          }
          displayText = truncated;
        } else {
          // First line itself is too long, truncate it
          let truncated = firstLine;
          for (let i = firstLine.length; i > 0; i--) {
            const testText = firstLine.substring(0, i) + "...";
            if (doc.getTextWidth(testText) <= availableWidth) {
              truncated = testText;
              break;
            }
          }
          displayText = truncated;
        }
      }

      doc.text(displayText, xPos, yPos, {
        align: align as "left" | "right" | "center",
        maxWidth: availableWidth,
      });
    });

    // Draw vertical lines between columns (align with header lines)
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.1);
    for (let i = 1; i < colPositions.length - 1; i++) {
      doc.line(
        colPositions[i],
        yPosition,
        colPositions[i],
        yPosition + rowHeight,
      );
    }

    // Draw horizontal line between rows
    if (rowIndex < transactionsToShow.length - 1) {
      doc.setDrawColor(...borderGrey);
      doc.setLineWidth(0.1);
      doc.line(
        margin,
        yPosition + rowHeight,
        margin + contentWidth,
        yPosition + rowHeight,
      );
    }

    yPosition += rowHeight;
  });

  // Table outer border
  doc.setDrawColor(...borderGrey);
  doc.setLineWidth(0.3);
  doc.rect(margin, tableStartY, contentWidth, yPosition - tableStartY, "S");

  yPosition += 10;

  // Note
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Note:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...darkGrey);
  const noteText =
    "Please review this statement carefully. Any discrepancies or unrecognised transactions must be reported to our Customer Support immediately and within seven (7) days of the statement date.";
  doc.text(noteText, margin, yPosition + 5, {
    maxWidth: contentWidth,
  });

  yPosition += 12;

  // Disclaimer
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Disclaimer:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...darkGrey);
  const disclaimerText =
    "Cosmonyx Ltd, incorporated in UK (56 693 788), is Registered at Dunajská 66, Bratislava - Staré Mesto 811 08, Slovak Republic. Cosmonyx assumes no responsibility or liability for any errors or omissions in the content.";
  doc.text(disclaimerText, margin, yPosition + 5, {
    maxWidth: contentWidth,
  });

  // Page number
  doc.setFontSize(8);
  doc.setTextColor(...darkGrey);
  doc.text("Page 1 of 1", margin, pageHeight - 8);

  // Filename
  const fileName = `Account_Statement_${data.period.from.replace(/\s/g, "_")}_to_${data.period.to.replace(/\s/g, "_")}.pdf`;

  // Save
  doc.save(fileName);
};

// Generate PDF as blob and open for printing
export const generateStatementPDFForPrint = async (
  data: StatementData,
): Promise<void> => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 10;
  const contentWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  // Helper function to convert hex to RGB
  const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) {
      throw new Error(`Invalid hex color: ${hex}`);
    }
    return [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16),
    ] as [number, number, number];
  };

  // Colors from theme (grayscale)
  const darkGrey = hexToRgb(grayscale[800]); // #151F29 - dark grey text
  const borderGrey = hexToRgb(grayscale[200]); // #E7E9EB - border grey
  const white = [255, 255, 255] as [number, number, number];
  const redColor = hexToRgb(error[600]); // #DC2626 - red for negative money out

  // Background - white for simplicity
  doc.setFillColor(...white);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // Header - Logo and Company Name
  // Draw logo icon (two interlocking circles) and text
  const logoX = margin;
  const logoY = yPosition + 3;
  const circleRadius = 2.5;
  const circleSpacing = 4;

  // Draw interlocking circles
  doc.setDrawColor(...darkGrey);
  doc.setLineWidth(0.5);
  doc.circle(logoX + circleRadius, logoY, circleRadius, "S");
  doc.circle(
    logoX + circleRadius + circleSpacing,
    logoY + 1,
    circleRadius,
    "S",
  );

  // cosmonyx text
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("cosmonyx", logoX + circleRadius * 2 + circleSpacing + 3, logoY + 2);

  // Company Name
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...darkGrey);
  doc.text(
    data.companyName || "ABC Corporations Ltd",
    pageWidth - margin,
    yPosition + 8,
    {
      align: "right",
    },
  );

  yPosition += 20;

  // Title - Extract month and year from period
  const getStatementTitle = (period: { from: string; to: string }) => {
    const dateParts = period.to.split(" ");
    if (dateParts.length >= 3) {
      const month = dateParts[1];
      const year = dateParts[2];
      const monthNames: { [key: string]: string } = {
        Jan: "January",
        Feb: "February",
        Mar: "March",
        Apr: "April",
        May: "May",
        Jun: "June",
        Jul: "July",
        Aug: "August",
        Sep: "September",
        Oct: "October",
        Nov: "November",
        Dec: "December",
      };
      return `Account Statement - ${monthNames[month] || month} ${year}`;
    }
    return `Account Statement - ${period.from} to ${period.to}`;
  };

  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text(getStatementTitle(data.period), margin, yPosition);
  yPosition += 10;

  // Statement Summary Card (Left) - Table format
  const cardWidth = (contentWidth - 8) / 2;
  const summaryRowHeight = 7;
  const summaryPadding = 8;
  const summaryRows = [
    { label: "Period", value: `${data.period.from} to ${data.period.to}` },
    { label: "Opening Balance", value: data.openingBalance },
    { label: "Total Money In", value: data.totalMoneyIn },
    { label: "Total Money Out", value: data.totalMoneyOut },
    { label: "Closing Balance", value: data.closingBalance, bold: true },
  ];
  const titleHeight = 10;
  const cardHeight = titleHeight + summaryRows.length * summaryRowHeight + 4;

  // Simple border - just outline (no fill)
  doc.setDrawColor(...borderGrey);
  doc.setLineWidth(0.2);
  doc.rect(margin, yPosition, cardWidth, cardHeight, "S");

  // Title
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Statement Summary", margin + summaryPadding, yPosition + 7);

  // Table rows
  let summaryY = yPosition + titleHeight + 4;
  summaryRows.forEach((row, index) => {
    if (index > 0) {
      doc.setDrawColor(...borderGrey);
      doc.setLineWidth(0.2);
      doc.line(
        margin + summaryPadding,
        summaryY - summaryRowHeight / 2,
        margin + cardWidth - summaryPadding,
        summaryY - summaryRowHeight / 2,
      );
    }

    // Label - left aligned
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...darkGrey);
    doc.text(`${row.label}:`, margin + summaryPadding, summaryY);

    // Value - right aligned
    doc.setFontSize(11);
    if (row.bold) {
      doc.setFont("helvetica", "bold");
    } else {
      doc.setFont("helvetica", "normal");
    }
    doc.setTextColor(...darkGrey);
    doc.text(row.value, margin + cardWidth - summaryPadding, summaryY, {
      align: "right",
    });

    summaryY += summaryRowHeight;
  });

  // Account Details Card (Right) - Table format
  const rightCardX = margin + cardWidth + 8;
  const accountRows = [
    { label: "Account Number", value: data.accountNumber },
    { label: "SWIFT/BIC", value: data.swiftBic },
    { label: "Currency", value: data.currency },
  ];
  const accountCardHeight =
    titleHeight + accountRows.length * summaryRowHeight + 4;

  // Simple border - just outline (no fill)
  doc.setDrawColor(...borderGrey);
  doc.setLineWidth(0.2);
  doc.rect(rightCardX, yPosition, cardWidth, accountCardHeight, "S");

  // Title
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Account Details", rightCardX + summaryPadding, yPosition + 7);

  // Table rows
  let accountY = yPosition + titleHeight + 4;
  accountRows.forEach((row, index) => {
    if (index > 0) {
      doc.setDrawColor(...borderGrey);
      doc.setLineWidth(0.2);
      doc.line(
        rightCardX + summaryPadding,
        accountY - summaryRowHeight / 2,
        rightCardX + cardWidth - summaryPadding,
        accountY - summaryRowHeight / 2,
      );
    }

    // Label - left aligned
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...darkGrey);
    doc.text(`${row.label}:`, rightCardX + summaryPadding, accountY);

    // Value - right aligned
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...darkGrey);
    doc.text(row.value, rightCardX + cardWidth - summaryPadding, accountY, {
      align: "right",
    });

    accountY += summaryRowHeight;
  });

  yPosition += Math.max(cardHeight, accountCardHeight) + 12;

  // Transactions Section
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Transactions", margin, yPosition);
  yPosition += 8;

  // Transactions Table
  const tableStartY = yPosition;
  const rowHeight = 9;
  const headerHeight = 9;
  const cellPadding = 2.5;
  // Optimized column widths - must sum to 1.0
  const colWidths = [
    contentWidth * 0.15, // Created
    contentWidth * 0.08, // Tran. ID
    contentWidth * 0.12, // Transfer Type
    contentWidth * 0.33, // Description
    contentWidth * 0.1, // Money In
    contentWidth * 0.11, // Money Out
    contentWidth * 0.11, // Balance
  ];

  // Calculate column start positions
  const colPositions: number[] = [margin];
  let currentPos = margin;
  for (let i = 0; i < colWidths.length; i++) {
    currentPos += colWidths[i];
    colPositions.push(currentPos);
  }

  // Header - Use darkGrey to match Figma
  doc.setFillColor(...darkGrey);
  doc.rect(margin, yPosition, contentWidth, headerHeight, "F");

  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...white);
  const headers = [
    "Created",
    "Tran. ID",
    "Transfer Type",
    "Description",
    "Money In",
    "Money Out",
    "Balance",
  ];
  headers.forEach((header, index) => {
    const align = index >= 4 ? "right" : "left"; // Right align money columns
    const xPos =
      colPositions[index] +
      (align === "right" ? colWidths[index] - cellPadding : cellPadding);
    const yPos = yPosition + headerHeight / 2 + 2.5; // Center vertically
    doc.text(header, xPos, yPos, {
      align: align as "left" | "right" | "center",
    });
  });

  // Draw vertical lines in header (white lines on darkGrey background)
  doc.setDrawColor(...white);
  doc.setLineWidth(0.1);
  for (let i = 1; i < colPositions.length - 1; i++) {
    doc.line(
      colPositions[i],
      yPosition,
      colPositions[i],
      yPosition + headerHeight,
    );
  }

  yPosition += headerHeight;

  // Table Rows - limit to fit on one page
  doc.setFontSize(7);
  doc.setFont("helvetica", "normal");
  const maxRows = Math.floor((pageHeight - yPosition - 50) / rowHeight);
  const transactionsToShow = data.transactions.slice(0, maxRows);

  transactionsToShow.forEach((transaction, rowIndex) => {
    // Row background
    doc.setFillColor(...white);
    doc.rect(margin, yPosition, contentWidth, rowHeight, "F");

    const rowData = [
      transaction.created,
      transaction.tranId,
      transaction.transferType,
      transaction.description,
      transaction.moneyIn,
      transaction.moneyOut,
      transaction.balance,
    ];

    rowData.forEach((cell, cellIndex) => {
      // Set text color - red for Money Out (column 5) if negative
      if (cellIndex === 5 && (cell.startsWith("-") || cell.includes("-"))) {
        doc.setTextColor(...redColor);
      } else {
        doc.setTextColor(...darkGrey);
      }

      let displayText = cell;
      const availableWidth = colWidths[cellIndex] - cellPadding * 2;

      // Use jsPDF's text measurement for accurate truncation
      const textWidth = doc.getTextWidth(displayText);

      if (textWidth > availableWidth) {
        let truncatedText = displayText;
        while (
          doc.getTextWidth(truncatedText + "...") > availableWidth &&
          truncatedText.length > 0
        ) {
          truncatedText = truncatedText.slice(0, -1);
        }
        displayText = truncatedText + "...";
      }

      const align = cellIndex >= 4 ? "right" : "left"; // Right align money columns
      const xPos =
        colPositions[cellIndex] +
        (align === "right" ? colWidths[cellIndex] - cellPadding : cellPadding);
      const yPos = yPosition + rowHeight / 2 + 3; // Center text vertically

      doc.text(displayText, xPos, yPos, {
        align: align as "left" | "right" | "center",
        maxWidth: availableWidth,
      });
    });

    // Draw vertical lines between columns (align with header lines)
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.1);
    for (let i = 1; i < colPositions.length - 1; i++) {
      doc.line(
        colPositions[i],
        yPosition,
        colPositions[i],
        yPosition + rowHeight,
      );
    }

    // Draw horizontal line between rows
    if (rowIndex < transactionsToShow.length - 1) {
      doc.setDrawColor(...borderGrey);
      doc.setLineWidth(0.1);
      doc.line(
        margin,
        yPosition + rowHeight,
        margin + contentWidth,
        yPosition + rowHeight,
      );
    }

    yPosition += rowHeight;
  });

  // Table outer border
  doc.setDrawColor(...borderGrey);
  doc.setLineWidth(0.3);
  doc.rect(margin, tableStartY, contentWidth, yPosition - tableStartY, "S");

  yPosition += 10;

  // Note
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Note:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...darkGrey);
  const noteText =
    "Please review this statement carefully. Any discrepancies or unrecognised transactions must be reported to our Customer Support immediately and within seven (7) days of the statement date.";
  doc.text(noteText, margin, yPosition + 5, {
    maxWidth: contentWidth,
  });

  yPosition += 12;

  // Disclaimer
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...darkGrey);
  doc.text("Disclaimer:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...darkGrey);
  const disclaimerText =
    "Cosmonyx Ltd, incorporated in UK (56 693 788), is Registered at Dunajská 66, Bratislava - Staré Mesto 811 08, Slovak Republic. Cosmonyx assumes no responsibility or liability for any errors or omissions in the content.";
  doc.text(disclaimerText, margin, yPosition + 5, {
    maxWidth: contentWidth,
  });

  // Page number
  doc.setFontSize(8);
  doc.setTextColor(...darkGrey);
  doc.text("Page 1 of 1", margin, pageHeight - 8);

  // Generate PDF as blob
  const pdfBlob = doc.output("blob");

  // Create object URL
  const pdfUrl = URL.createObjectURL(pdfBlob);

  // Open in new window and trigger print
  const printWindow = window.open(pdfUrl, "_blank");

  if (printWindow) {
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
        // Clean up after printing
        setTimeout(() => {
          URL.revokeObjectURL(pdfUrl);
        }, 1000);
      }, 250);
    };
  } else {
    // Fallback: if popup blocked, download the PDF
    doc.save(
      `Account_Statement_${data.period.from.replace(/\s/g, "_")}_to_${data.period.to.replace(/\s/g, "_")}.pdf`,
    );
  }
};
