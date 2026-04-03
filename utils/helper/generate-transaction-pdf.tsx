import jsPDF from "jspdf";
import { grayscale, primary } from "../../theme/colors";

export interface TransactionComment {
  title: string;
  comments: string[];
  author: string;
  timestamp: string;
}

export interface TransactionPDFData {
  transactionId: string;
  amount: string;
  date: string;
  transactionType: string;
  type: string;
  status: string;
  createdAt: string;
  executedAt: string;
  executedBy: string;
  description: string;
  accountCredited: {
    accountNumber: string;
    accountTitle: string;
    email: string;
  };
  comments: TransactionComment[];
}

export const generateTransactionPDF = async (
  data: TransactionPDFData,
): Promise<void> => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15; // Standardized margin
  const contentWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  // Helper function to convert hex to RGB
  const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return [0, 0, 0];
    return [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16),
    ];
  };

  // Colors from theme
  const lightBlue = hexToRgb("#F0F7FF"); // Primary/50
  const blueAccent = hexToRgb(primary[500] || "#3B82F6"); 
  const borderGrey = hexToRgb(grayscale[300] || "#E5E7EB");
  const metaGrey = hexToRgb(grayscale[600] || "#4B5563");
  const black: [number, number, number] = [0, 0, 0];

  // Header - Logo (Centered)
  const logoY = yPosition + 5;
  const logoStartX = pageWidth / 2 - 22;
  
  // Interlocking circles logo
  doc.setDrawColor(...black);
  doc.setLineWidth(0.6);
  doc.circle(logoStartX, logoY + 2, 3.5, "S");
  doc.circle(logoStartX + 5, logoY + 3.2, 3.5, "S");

  // Logo Text
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...black);
  doc.text("cosmonyx", logoStartX + 12, logoY + 4);

  yPosition += 25;

  /**
   * Helper to draw a table with specific styling:
   * Thick blue outer border, light blue fill, grey internal lines.
   */
  const drawStyledTable = (title: string, rows: { label: string; value: string }[]) => {
    // Section Title
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...black);
    doc.text(title, margin, yPosition);
    yPosition += 6;

    const rowHeight = 8.5;
    const labelWidth = contentWidth * 0.42;
    const tableHeight = rows.length * rowHeight;

    // 1. Fill entire table background with light blue
    doc.setFillColor(...lightBlue);
    doc.rect(margin, yPosition, contentWidth, tableHeight, "F");

    // 2. Draw Internal Horizontal Lines (Grey)
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.2);
    for (let i = 1; i < rows.length; i++) {
      doc.line(margin, yPosition + (i * rowHeight), margin + contentWidth, yPosition + (i * rowHeight));
    }

    // 3. Draw Vertical Column Divider (Grey)
    doc.line(margin + labelWidth, yPosition, margin + labelWidth, yPosition + tableHeight);

    // 4. Draw Thick Blue Outer Border
    doc.setDrawColor(...blueAccent);
    doc.setLineWidth(0.8);
    doc.rect(margin, yPosition, contentWidth, tableHeight, "S");

    // 5. Add Text Content
    rows.forEach((row, index) => {
      const rowY = yPosition + (index * rowHeight) + 5.5;
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(...black);
      
      // Label (Left)
      doc.text(row.label, margin + 4, rowY);
      
      // Value (Right)
      doc.text(row.value || "-", margin + labelWidth + 4, rowY, { 
        maxWidth: contentWidth - labelWidth - 8 
      });
    });

    yPosition += tableHeight + 10;
  };

  // --- Transaction Details ---
  drawStyledTable("Transaction Details", [
    { label: "ID", value: data.transactionId },
    { label: "Amount", value: data.amount },
    { label: "Date", value: data.date },
    { label: "Transaction", value: data.transactionType },
    { label: "Type", value: data.type },
    { label: "Status", value: data.status },
    { label: "Created At", value: data.createdAt },
    { label: "Executed At", value: data.executedAt },
    { label: "Executed By", value: data.executedBy },
    { label: "Description", value: data.description },
  ]);

  // --- Account Credited ---
  drawStyledTable("Account Credited", [
    { label: "Account Number", value: data.accountCredited.accountNumber },
    { label: "Account Title", value: data.accountCredited.accountTitle },
    { label: "Email", value: data.accountCredited.email },
  ]);

  // --- Transaction Comments History ---
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...black);
  doc.text("Transaction Comments History", margin, yPosition);
  yPosition += 8;

  data.comments.forEach((comment) => {
    // Page break logic
    if (yPosition > pageHeight - 25) {
      doc.addPage();
      yPosition = margin;
    }

    // Comment Title (e.g., "Created / Status")
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(comment.title, margin, yPosition);
    yPosition += 5;

    // Body: "Official Comment: ..."
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    const bodyText = comment.comments.join(" ");
    const formattedBody = bodyText.toLowerCase().startsWith("official") 
      ? bodyText 
      : `Official Comment: ${bodyText}`;
    
    const lines = doc.splitTextToSize(formattedBody, contentWidth);
    doc.text(lines, margin, yPosition);
    yPosition += (lines.length * 4.5);

    // Meta: "Commented By: [Name] [Timestamp]"
    doc.setFontSize(8.5);
    doc.setTextColor(...metaGrey);
    const author = comment.author.replace(/^by:\s*/i, "");
    doc.text(`Commented By: ${author} ${comment.timestamp}`, margin, yPosition);
    
    yPosition += 10;
    doc.setTextColor(...black); // Reset for next iteration
  });

  // Save PDF
  doc.save(`Transaction_${data.transactionId}.pdf`);
};