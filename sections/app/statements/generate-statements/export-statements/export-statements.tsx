"use client";

import { Box, Typography, Grid2 } from "@mui/material";
import { DownloadPDFIcon } from "@root/components/icons";
import TableChartIcon from "@mui/icons-material/TableChart";
import DescriptionIcon from "@mui/icons-material/Description";
import PrintIcon from "@mui/icons-material/Print";
import { NonPrintArea } from "@root/components";
import {
  generateStatementPDF,
  generateStatementPDFForPrint,
  generateStatementExcel,
  generateStatementCSV,
  type StatementData,
} from "@root/utils";

interface ExportStatementsSectionProps {
  exportStatementData?: StatementData | null;
}

export default function ExportStatementsSection({
  exportStatementData,
}: ExportStatementsSectionProps) {
  const handleExportPDF = async () => {
    if (!exportStatementData) return;
    await generateStatementPDF(exportStatementData);
  };

  const handleExportExcel = () => {
    if (!exportStatementData) return;
    generateStatementExcel(exportStatementData);
  };

  const handleExportCSV = () => {
    if (!exportStatementData) return;
    generateStatementCSV(exportStatementData);
  };

  const handlePrint = async () => {
    if (!exportStatementData) return;
    await generateStatementPDFForPrint(exportStatementData);
  };

  const exportOptions = [
    {
      label: "PDF Statement",
      icon: (
        <Box
          sx={{
            position: "relative",
            display: "inline-flex",
            "& svg": {
              filter:
                "drop-shadow(0 0 0.5px black) drop-shadow(0 0 0.5px black) drop-shadow(0 0 0.5px black)",
            },
          }}
        >
          <DownloadPDFIcon
            width="24px"
            height="24px"
            iconColor="common.white"
          />
        </Box>
      ),
      onClick: handleExportPDF,
    },
    {
      label: "Excel Report",
      icon: (
        <Box
          sx={{
            position: "relative",
            display: "inline-flex",
            "& svg": {
              filter:
                "drop-shadow(0 0 0.5px black) drop-shadow(0 0 0.5px black) drop-shadow(0 0 0.5px black)",
            },
          }}
        >
          <TableChartIcon
            sx={{
              fontSize: 24,
              color: "common.white",
            }}
          />
        </Box>
      ),
      onClick: handleExportExcel,
    },
    {
      label: "CSV Data",
      icon: (
        <Box
          sx={{
            position: "relative",
            display: "inline-flex",
            "& svg": {
              filter:
                "drop-shadow(0 0 0.5px black) drop-shadow(0 0 0.5px black) drop-shadow(0 0 0.5px black)",
            },
          }}
        >
          <DescriptionIcon
            sx={{
              fontSize: 24,
              color: "common.white",
            }}
          />
        </Box>
      ),
      onClick: handleExportCSV,
    },
    {
      label: "Print Statement",
      icon: (
        <Box
          sx={{
            position: "relative",
            display: "inline-flex",
            "& svg": {
              filter:
                "drop-shadow(0 0 0.5px black) drop-shadow(0 0 0.5px black) drop-shadow(0 0 0.5px black)",
            },
          }}
        >
          <PrintIcon
            sx={{
              fontSize: 24,
              color: "common.white",
            }}
          />
        </Box>
      ),
      onClick: handlePrint,
    },
  ];

  if (!exportStatementData) {
    return null;
  }

  return (
    <>
      <NonPrintArea>
        <Box
          sx={{
            width: "100%",
            p:0,
            mb:3,
          }}
        >
          {/* Export As UI - implemented directly in section */}
          <Box
            sx={{
              width: "100%",
              backgroundColor: "common.white",
              borderRadius: 2,
              padding: 2,
              border: "1px solid",
              borderColor: "grayscale.200",
            }}
          >
            <Typography
              variant="textMdBold"
              sx={{
                mb: 2.5,
                color: "grayscale.800",
                textAlign: "center",
              }}
            >
              Export as:
            </Typography>
            <Grid2 container spacing={2} mt={1}>
              {exportOptions.map((option, index) => (
                <Grid2 size={{ xs: 6, sm: 3 }} key={index}>
                  <Box
                    onClick={option.onClick}
                    sx={{
                      backgroundColor: "common.white",
                      borderRadius: 1.5,
                      padding: "5px",
                      border: "1px solid",
                      borderColor: "grayscale.200",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 1.5,
                      minHeight: "40px",
                      width: "100%",
                    }}
                    >
                    {option.icon}
                    <Typography
                      variant="textSm"
                      sx={{
                        color: "primary.main",
                        textAlign: "center",
                      }}
                    >
                      {option.label}
                    </Typography>
                  </Box>
                </Grid2>
              ))}
            </Grid2>
          </Box>
        </Box>
      </NonPrintArea>
    </>
  );
}
